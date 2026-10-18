import { Experience } from '@/lib/types';

export const experiences: Experience[] = [
  {
    id: '0',
    company: 'Open-ROOM',
    position: 'Asistente de Revenue Manager (consultora hotelera)',
    location: 'España',
    startDate: '2026-04',
    current: true,
    description: [
      'Yield management: apoyo directo al Revenue Manager en la gestión de tarifas y disponibilidad.',
      'Trabajo diario con channel manager, extranets de agencias y back office propio.'
    ],
    technologies: [],
    project: {
      title: 'Proyecto: análisis automatizado de opiniones de huéspedes',
      steps: ['CSV de reseñas', 'Periodo a elegir', 'Informe de mejoras'],
      description:
        'Automatiza un proceso que antes era manual y convierte las opiniones de los clientes en información para decidir.'
    }
  },
  {
    id: '1',
    company: 'Tragsatec',
    position: 'Técnico',
    location: 'España',
    startDate: '2025-11',
    endDate: '2026-04',
    current: false,
    description: [
      'Evaluación de documentación y expedientes de ayudas COVID, con informes de requerimiento o reintegro.'
    ],
    technologies: []
  },
  {
    id: '2',
    company: 'Ayuntamiento de Binissalem',
    position: 'Técnico-Económico en el Departamento de Servicios Económicos',
    location: 'Binissalem, España',
    startDate: '2024-12',
    endDate: '2025-11',
    current: false,
    description: [
      'Seguimiento de normativas fiscales y presupuestarias',
      'Análisis económico para la toma de decisiones',
      'Elaboración de informes financieros'
    ],
    technologies: ['Análisis Económico', 'Normativas Fiscales', 'Informes Financieros']
  },
  {
    id: '3',
    company: 'Proyecto TFM - Universidad Complutense de Madrid',
    position: 'Proyecto Predictivo de Machine Learning con Visualización de Datos',
    location: 'Madrid, España',
    startDate: '2024-05',
    endDate: '2024-09',
    current: false,
    description: [
      'Desarrollo de modelo predictivo utilizando técnicas de machine learning',
      'Creación de visualizaciones interactivas de datos',
      'Análisis exhaustivo de datasets complejos',
      'Implementación de algoritmos de aprendizaje automático'
    ],
    technologies: ['Python', 'Machine Learning', 'Visualización de Datos', 'Pandas', 'Scikit-learn', 'Tableau']
  },
  {
    id: '4',
    company: 'Proyecto Universitario',
    position: 'Proyecto Predictivo de Machine Learning',
    location: 'España',
    startDate: '2024-02',
    endDate: '2024-04',
    current: false,
    description: [
      'Desarrollo de modelo predictivo de machine learning',
      'Procesamiento y análisis de datos',
      'Implementación de algoritmos de aprendizaje automático'
    ],
    technologies: ['Python', 'Machine Learning', 'Pandas', 'Scikit-learn']
  },
  {
    id: '5',
    company: 'Parc BIT',
    position: 'Prácticas como Economista',
    location: 'Palma, España',
    startDate: '2023-01', // Fecha aproximada, ajusta si conoces la fecha exacta
    endDate: '2023-06', // Fecha aproximada
    current: false,
    description: [
      'Análisis del mercado en empresa tecnológica de Internet of Things',
      'Determinación de mercado potencial',
      'Plan de industrialización',
      'Estudio del arte acerca del producto'
    ],
    technologies: ['Análisis de Mercado', 'Economía', 'IoT']
  }
];
