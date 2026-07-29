export interface Resource {
  _id?: string;
  title: string;
  type: "Video" | "PDF" | "Link" | "Assignment" | "Quiz";
  url: string;
  description?: string;
}

export interface SubModule {
  _id?: string;
  subModuleName: string;
  description?: string;
  resources: Resource[];
}

export interface Module {
  _id?: string;
  moduleName: string;
  subModules: SubModule[];
}

export interface Course {
  _id: string;
  courseName: string;
  modules: Module[];
}