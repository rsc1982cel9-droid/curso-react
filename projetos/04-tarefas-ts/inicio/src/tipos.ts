// TODO 1: defina o tipo Tarefa com id (number), texto (string) e feita (boolean)
export type Tarefa = {
  id: number;
};

// TODO 2: transforme Filtro em um union de literais: "todas" | "pendentes" | "feitas"
export type Filtro = string;
