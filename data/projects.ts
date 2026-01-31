import { Project } from '@/lib/types';

export const projects: Project[] = [
  {
    id: 'pump-it-up',
    title: 'Pump it Up: Data Mining the Water Table',
    description: 'Modelo predictivo de Machine Learning desarrollado para la competencia de DrivenData. Predicción del estado de bombas de agua en Tanzania con un score de 0.7974.',
    longDescription: 'Proyecto desarrollado para la competencia de DrivenData "Pump it Up: Data Mining the Water Table". El objetivo es predecir qué bombas de agua están funcionales, necesitan reparación o no funcionan en Tanzania. El modelo Random Forest obtuvo un score de 0.7974, utilizando técnicas de feature engineering, oversampling (SMOTE) y análisis exploratorio de datos.',
    technologies: ['Python', 'Scikit-learn', 'Random Forest', 'XGBoost', 'SMOTE', 'Pandas', 'Matplotlib', 'Seaborn', 'PyCaret'],
    githubUrl: 'https://github.com/luissinho1999',
    featured: true,
    category: 'machine-learning',
    notebookId: 'mejor-modelo' // Vincula con el notebook interactivo
  },
  {
    id: 'sql-bases-datos',
    title: 'Bases de Datos SQL - Tarea Final',
    description: 'Proyecto completo de SQL del Máster en Data Science. Incluye modelado de bases de datos (ER, Lógico, Físico) y consultas complejas para análisis de pedidos, establecimientos y devoluciones.',
    longDescription: 'Proyecto final de la asignatura SQL del Máster Data Science, Big Data & Business Analytics. El proyecto incluye: diseño de modelo Entidad-Relación, modelo lógico y modelo físico; consultas SQL complejas con JOINs, agregaciones y subconsultas; análisis de datos de pedidos, establecimientos y devoluciones; y un análisis final sobre la reducción de impagos mediante el estudio de establecimientos que ofrecen reembolsos. El análisis demuestra que los establecimientos con política de reembolsos tienen un porcentaje de impagos significativamente menor (3.95% vs 6.07%).',
    technologies: ['SQL', 'MySQL', 'Modelado de Datos', 'JOINs', 'Agregaciones', 'Vistas', 'Subconsultas'],
    githubUrl: 'https://github.com/luissinho1999',
    featured: true,
    category: 'data-science',
    sqlFileUrl: '/projects/sql-tarea-final.sql'
  }
  // Añade más proyectos aquí
];
