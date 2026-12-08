import { prisma } from "@/lib/prisma";
import HomeHero from "@/components/home/HomeHero";
import HomeFeatureSections from "@/components/home/HomeFeatureSections";
import HomeDynamicSections from "@/components/home/HomeDynamicSections";
import type { TeamMember } from "@/components/TeamSlider";

import founderImg from "../../public/founder.jpg";
import cofounderImg from "../../public/cofounder.jpg";
import pmImg from "../../public/pm.jpg";
import teamleadImg from "../../public/teamlead.jpg";

export default async function Home() {
  const [
    donorCount,
    totalRequests,
    bloodBankCount,
    completedRequests,
    pendingRequests,
  ] = await Promise.all([
    prisma.donorProfile.count({ where: { isAvailable: true } }).catch(() => 0),
    prisma.bloodRequest.count().catch(() => 0),
    prisma.bloodBankProfile.count().catch(() => 0),
    prisma.bloodRequest
      .count({ where: { status: { in: ["COMPLETED", "ACCEPTED"] } } })
      .catch(() => 0),
    prisma.bloodRequest
      .findMany({
        where: { status: "PENDING" },
        orderBy: [{ isEmergency: "desc" }, { createdAt: "desc" }],
        take: 8,
        select: {
          id: true,
          patientName: true,
          bloodGroup: true,
          units: true,
          hospital: true,
          city: true,
          isEmergency: true,
          requiredBefore: true,
        },
      })
      .catch(() => []),
  ]);

  const livesSaved = completedRequests * 3;

  const activeRequests = pendingRequests.map((req) => ({
    ...req,
    requiredBefore: req.requiredBefore.toISOString(),
  }));

  const teamMembers: TeamMember[] = [
    {
      name: "Pankaj Sadiyal",
      role: "Founder & CEO",
      image: founderImg,
      bio: '"I started RaktaSetu with a simple vision: no life should be lost due to a lack of blood availability. By bridging the gap between willing donors and those in critical need, we\'re building a community where saving a life is as simple as a click."',
      linkedin: "https://www.linkedin.com/in/pankaj-sadyal-49572a87",
      instagram: "https://www.instagram.com/pankajsadyal?igsi=MXV0NTE2MXcyMndl",
      facebook: "https://www.facebook.com/share/1DQ5pb9jP7/?mibextid=wwXIfr",
    },
    {
      name: "Atinder Thakur",
      role: "Co-Founder & COO",
      image: cofounderImg,
      bio: '"We are on a mission to completely revolutionize the way blood emergencies are handled. Our platform acts as a critical lifeline that transforms the chaotic process of finding blood into a streamlined, reliable, and instantaneous connection."',
      linkedin: "#",
      instagram: "#",
      facebook: "#",
    },
    {
      name: "Mahesh Sharma",
      role: "Head of Operations",
      image: pmImg,
      bio: '"Executing our vision takes precision and dedication. I ensure that every aspect of RaktaSetu runs smoothly, bridging the gap between our development teams and the end-users. When lives are on the line, our platform\'s reliability is absolutely critical."',
      linkedin: "#",
      instagram: "#",
      facebook: "#",
    },
    {
      name: "Manoj Sharma",
      role: "Technical Lead",
      image: teamleadImg,
      bio: '"Building a seamless, lightning-fast platform is my core mission. Every piece of code we write is optimized to connect donors with receivers in the blink of an eye, because every single second matters in an emergency."',
      linkedin: "#",
      instagram: "#",
      facebook: "#",
    },
  ];

  return (
    <div className="flex flex-col bg-background min-h-screen font-sans transition-colors">
      <HomeHero
        stats={{
          donorCount,
          livesSaved,
          bloodBankCount,
          totalRequests,
        }}
      />
      <HomeFeatureSections />
      <HomeDynamicSections
        activeRequests={activeRequests}
        teamMembers={teamMembers}
      />
    </div>
  );
}
