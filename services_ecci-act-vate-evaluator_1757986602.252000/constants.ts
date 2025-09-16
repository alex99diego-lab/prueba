
import type { Participant, RubricCriterion } from './types';

// IMPORTANT: Replace this with your own Google Apps Script Web App URL after deploying.
export const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyATPkM1bcG2sq_GVImi2aLE4R9-hYI83YZIGUuhRcH4y_MeB18yoLi4_UgRagH0755/exec';

export const PARTICIPANTS: Participant[] = [
 
  {
    id: 2,
    name: 'LUIS ALFONSO AGATON',
    department: 'INGENIERÍA QUÍMICA',
    videoUrl: 'https://drive.google.com/file/d/1FzlpwvuKBgLiwtDLLClzpnS5lnBSsC2s/view?usp=sharing',
  },
  {
    id: 3,
    name: 'Ramírez Juan Camilo',
    department: 'PROFESIONAL LENGUAS MODERNAS',
    videoUrl: 'https://youtu.be/e9kgCufLJJw',
  },
  {
    id: 4,
    name: 'Hugo Antonio Celemín Castro',
    department: 'ENTRENAMIENTO DEPORTIVO',
    videoUrl: 'https://drive.google.com/file/d/1XBcRHuQeE-OvmQDrHCOqzpY1MZBEYNLQ/view?usp=sharing',
  },
  {
    id: 5,
    name: 'JUANA YADIRA MARTIN PERICO',
    department: 'INGENIERÍA BIOMÉDICA',
    videoUrl: 'https://drive.google.com/file/d/1fXu8wYmwMFnfyZGuDyOFPH_uhRT2gdXj/view?usp=sharing',
  },
  {
    id: 6,
    name: 'María Paula Lasso Gamboa',
    department: 'DIRECCION DE CIENCIAS BASICAS',
    videoUrl: 'https://drive.google.com/file/d/1mgF0dTxlL3WHQcPkIIS7CQTG3nsdNp0A/view?usp=sharing',
  },
  {
    id: 7,
    name: 'Rojas Gutiérrez Diana Clemencia',
    department: 'DIRECCION DE CIENCIAS BASICAS',
    videoUrl: 'https://youtu.be/2O9q_3uFF6s',
  },
  {
    id: 8,
    name: 'MARCANO GOMEZ ALEXANDRA DEL VALLE - VICTOR MANUEL GUTIERREZ',
    department: 'INGENIERÍA AMBIENTAL',
    videoUrl: 'https://drive.google.com/file/d/1Y0FhdB3i357GtwJT71uDMiFpGiluaYGp/view?usp=sharing',
  },
];

export const RUBRIC_CRITERIA: RubricCriterion[] = [
    {
        id: 'elementosClave',
        title: 'Elementos clave del video',
        levels: {
            min: { points: 1, description: 'Al video le faltan más de tres elementos claves solicitados en la convocatoria.' },
            med: { points: 3, description: 'Al video le faltan de uno a tres elementos claves solicitados en la convocatoria.' },
            max: { points: 5, description: 'El video incluye todos los elementos claves solicitados en la convocatoria.' },
        },
    },
    {
        id: 'propositoClaro',
        title: 'Propósito claro de la innovación',
        levels: {
            min: { points: 1, description: 'El propósito no está bien formulado pues no se identifica una necesidad o problema específico a resolver.' },
            med: { points: 3, description: 'Falta claridad en el propósito de innovación, aun cuando se vincula con una necesidad o problema no tiene relación con los objetivos presentados.' },
            max: { points: 5, description: 'El propósito está claramente formulado, se vincula con una necesidad o problema identificado.' },
        },
    },
    {
        id: 'conocimientoContexto',
        title: 'Conocimiento del contexto y de sus estudiantes',
        levels: {
            min: { points: 1, description: 'No se consideran características del contexto o de los estudiantes.' },
            med: { points: 3, description: 'Falta claridad en la relación de la experiencia de innovación con el contexto y con las necesidades identificadas.' },
            max: { points: 5, description: 'Se demuestra un conocimiento detallado del contexto y de los estudiantes, adaptando la innovación a sus necesidades.' },
        },
    },
    {
        id: 'integracionTecnologias',
        title: 'Integración de tecnologías (no solo digitales)',
        levels: {
            min: { points: 1, description: 'Carece de claridad en cómo la tecnología implementada impacta la experiencia de innovación.' },
            med: { points: 3, description: 'Aunque se integran algunos recursos o tecnologías (análogas o digitales), falta alinearlos con los objetivos de la experiencia de innovación.' },
            max: { points: 5, description: 'Se integran tecnologías o recursos de manera efectiva, alineándose con los objetivos de la experiencia de innovación.' },
        },
    },
    {
        id: 'resultadosExperiencia',
        title: 'Resultados de la experiencia de Innovación',
        levels: {
            min: { points: 1, description: 'No se exponen los resultados de la experiencia.' },
            med: { points: 3, description: 'Los resultados no son lo suficientemente concluyentes sobre el impacto generado con la experiencia.' },
            max: { points: 5, description: 'Existe una relación clara y coherente entre los objetivos planteados y los resultados obtenidos, se identifica claramente el impacto de la experiencia.' },
        },
    },
    {
        id: 'argumentoInnovacion',
        title: 'Argumento de innovación Pedagógica de la propuesta',
        levels: {
            min: { points: 1, description: 'Los argumentos se entienden como opinión personal pues ninguno presenta razones, o pruebas que definan su propuesta dentro del concepto de innovación pedagógica definido en las bases del concurso, de esta manera no es claro el valor diferencial de la propuesta o su contribución a la enseñanza.' },
            med: { points: 3, description: 'Aunque hay argumentos que presentan razones, o pruebas que definan su propuesta dentro del concepto de innovación pedagógica aun hay algunos que se entienden como opinión personal pues no presentan razones, o pruebas.' },
            max: { points: 5, description: 'Presenta razones, o pruebas que definen su propuesta dentro del concepto de innovación pedagógica definido en las bases del concurso, destacando su valor diferencial y su contribución a la enseñanza.' },
        },
    },
];
