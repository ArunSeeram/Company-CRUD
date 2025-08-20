export interface SkillInfo {
skillName: string; // required
skillRating: number; // 1..5
}


export interface EducationInfo {
instituteName: string; // required, max 50
courseName: string; // required, max 25
completedYear: string; // e.g. "Mar 2021"
}


export interface EmployeeInfo {
empName: string; // required, max 25
designation: 'Developer' | 'Manager' | 'System Admin' | 'Team Lead' | 'PM';
joinDate: string; // only past
email: string; // required, max 100
phoneNumber: string; // required, max 15
skillInfo: SkillInfo[];
educationInfo: EducationInfo[];
}


export interface Company {
id: string; // uuid
companyName: string; // required, max 50
address?: string | null;
email: string; // required, max 100
phoneNumber: string; // required, max 15
createdAt: string; // ISO string
empInfo: EmployeeInfo[];
}