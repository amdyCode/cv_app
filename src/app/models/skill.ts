import { FormControl } from "@angular/forms";

export interface Skill {
  id: string;
  name: string;
  highlighted: boolean;
}

export interface SoftSkill {
  id: string;
  name: string;
}

export interface SkillForm {
  id: FormControl<string | null>;
  name: FormControl<string | null>;
  highlighted: FormControl<boolean | null>;
}

export interface SoftSkillForm {
  id: FormControl<string | null>;
  name: FormControl<string | null>;
}