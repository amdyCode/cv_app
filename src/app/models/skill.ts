import { FormArray, FormControl, FormGroup } from "@angular/forms";

export interface Skill {
  id: string;
  name: string;
  highlighted: boolean;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: Skill[];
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

export interface SkillGroupForm {
  id: FormControl<string | null>;
  category: FormControl<string | null>;
  items: FormArray<FormGroup<SkillForm>>;
}

export interface SoftSkillForm {
  id: FormControl<string | null>;
  name: FormControl<string | null>;
}
