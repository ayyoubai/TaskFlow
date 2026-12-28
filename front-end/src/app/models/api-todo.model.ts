/**
 * Modèle de données renvoyé par l'API publique JSONPlaceholder (/todos).
 */
export interface ApiTodo {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}
