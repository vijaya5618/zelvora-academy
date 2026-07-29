export interface Course {
  _id: string;
  courseName: string;
  courseCode?: string;
  description?: string;
  duration?: string;
  price?: number;
  level?: string;
  isActive?: boolean;
  modules?: Module[];
}

export interface Module {
  _id?: string;
  moduleName: string;
  resources: Resource[];
}

export interface Resource {
  _id?: string;
  title: string;
  type: string;
  url: string;
}