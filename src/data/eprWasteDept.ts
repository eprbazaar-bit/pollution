import { EPR_CONSULTANCY_ITEMS } from './eprConsultancyData';
import { SWM_DEPARTMENT_ITEMS } from './swmDepartmentData';
import { OTHER_WASTE_CATEGORY_ITEMS } from './otherWasteData';
import {
  EPR_LEGAL_DISTINCTION_MATRIX,
  type DepartmentServiceItem,
  type DeptGroup,
  type EprMatrixRow,
  type FrameworkClassification,
} from './eprWasteTypes';

export {
  EPR_CONSULTANCY_ITEMS,
  SWM_DEPARTMENT_ITEMS,
  OTHER_WASTE_CATEGORY_ITEMS,
  EPR_LEGAL_DISTINCTION_MATRIX,
  type DepartmentServiceItem,
  type DeptGroup,
  type EprMatrixRow,
  type FrameworkClassification,
};

export const ALL_DEPARTMENT_SERVICES: DepartmentServiceItem[] = [
  ...EPR_CONSULTANCY_ITEMS,
  ...SWM_DEPARTMENT_ITEMS,
  ...OTHER_WASTE_CATEGORY_ITEMS,
];

export function getDepartmentServiceByPath(pathname: string): DepartmentServiceItem | undefined {
  const clean = pathname.replace(/\/+$/, '');
  return ALL_DEPARTMENT_SERVICES.find((item) => item.urlPath === clean);
}

export function getDepartmentServiceByGroupAndSlug(
  group: DeptGroup,
  slug: string
): DepartmentServiceItem | undefined {
  return ALL_DEPARTMENT_SERVICES.find((item) => item.group === group && item.slug === slug);
}
