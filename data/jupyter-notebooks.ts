import { JupyterNotebook } from '@/lib/types';

export const jupyterNotebooks: JupyterNotebook[] = [
  {
    id: 'mejor-modelo',
    title: 'Pump it Up: Data Mining the Water Table',
    description: 'Modelo predictivo de Machine Learning desarrollado para la competencia de DrivenData. El objetivo es predecir qué bombas de agua están funcionales, necesitan reparación o no funcionan en Tanzania. El modelo Random Forest obtuvo un score de 0.7974, utilizando técnicas de feature engineering, oversampling (SMOTE) y análisis exploratorio de datos.',
    notebookUrl: 'https://github.com/luissinho1999/notebooks/blob/main/Mejor_Modelo_Entrega%20(1).ipynb',
    githubUrl: 'https://github.com/luissinho1999',
    technologies: ['Python', 'Scikit-learn', 'Random Forest', 'XGBoost', 'SMOTE', 'Pandas', 'Matplotlib', 'Seaborn', 'PyCaret'],
    date: '2024-05-01',
    tags: ['Machine Learning', 'Random Forest', 'Clasificación', 'SMOTE', 'Feature Engineering', 'Competition', 'DrivenData'],
    featured: true
  }
  // Añade más notebooks aquí cuando los tengas
];
