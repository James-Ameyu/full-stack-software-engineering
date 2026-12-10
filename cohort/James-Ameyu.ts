
interface CohortMember {
    name: string;
    location: string;
    goals: string[];
    githubUrl?: string;
}

const member: CohortMember = {
    name: "James Ameyu Nartisio",
    location: "Kalobeyei, Kenya",
    goals: [
        "Become a skilled full-stack software engineer",
        "Learn TypeScript and JavaScript",
        "Build useful web applications",
        "Improve my programming skills"
    ],
    githubUrl: "https://github.com/James-Ameyu"
};

function introduce(member: CohortMember): string {
    return `Hello! My name is ${member.name}. I am from ${member.location}. My goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
