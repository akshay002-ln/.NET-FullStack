export interface Skill {
  skillName: string;
  proficiencyLevel: string;
}

export interface Project {
  projectTitle: string;
  technologiesUsed: string;
  projectDescription: string;
  githubUrl: string;
}

export interface JobApplication {
  id: string;
  mode: string;
  username: string;
  personalInformation: any;
  educationalInformation: any;
  professionalInformation: any;
  skills: Skill[];
  projects: Project[];
  submittedAt: Date;
}
