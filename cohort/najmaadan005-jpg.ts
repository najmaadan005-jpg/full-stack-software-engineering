interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const me: CohortMember = {
  name: "Najmo Adan Mohamed",
  location: "GARISSA",
  goals: ["learn TypeScript", "build full-stack apps"],
  githubUrl: "https://github.com/najmaadan005-jpg",
};

function introduce(member: CohortMember): string {
  return `Hi, I'm ${member.name} from ${member.location}, and my goals are to ${member.goals.join(" and ")}.`;
}

console.log(introduce(me));