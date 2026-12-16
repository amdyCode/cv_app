import { FormArray, FormControl, FormGroup } from "@angular/forms";
import { Education, EducationForm } from "./education";
import { Experience, ExperienceForm } from "./experience";
import { Language, LanguageForm } from "./language";
import { PersonalInfo, PersonalInfoForm } from "./personal-info";
import { Project, ProjectForm } from "./project";
import { SkillGroup, SkillGroupForm, SoftSkill, SoftSkillForm } from "./skill";

export interface CvData {
  themeColor: string;
  personalInfo: PersonalInfo;
  experiences: Experience[];
  projects: Project[];
  education: Education[];
  skills: SkillGroup[];
  softSkills: SoftSkill[];
  languages: Language[];
}

export interface CvFormModel {
  themeColor: FormControl<string | null>;
  personalInfo: FormGroup<PersonalInfoForm>;
  experiences: FormArray<FormGroup<ExperienceForm>>;
  projects: FormArray<FormGroup<ProjectForm>>;
  education: FormArray<FormGroup<EducationForm>>;
  skills: FormArray<FormGroup<SkillGroupForm>>;
  softSkills: FormArray<FormGroup<SoftSkillForm>>;
  languages: FormArray<FormGroup<LanguageForm>>;
}
