
import { neon } from '@netlify/neon';
import { UserData, AIAnalysis } from '../types';

// O driver neon() utiliza automaticamente a variável NETLIFY_DATABASE_URL se disponível,
// mas aqui garantimos o uso do process.env.NETLIFY_DATABASE_URL injetado.
const sql = neon(process.env.NETLIFY_DATABASE_URL!);

/**
 * Salva o registro de atendimento no banco de dados Postgres (Neon).
 * Assume-se a existência da tabela 'registrations' com as colunas correspondentes.
 */
export const saveToDatabase = async (userData: UserData, analysis: AIAnalysis) => {
  try {
    const result = await sql`
      INSERT INTO registrations (
        id, 
        timestamp, 
        operador, 
        tipo, 
        tkt, 
        localizador, 
        data_voo, 
        bio, 
        summary
      ) VALUES (
        ${userData.id}, 
        ${userData.timestamp}, 
        ${userData.operador}, 
        ${userData.tipo.join(',')}, 
        ${userData.tkt}, 
        ${userData.localizador}, 
        ${userData.dataVoo}, 
        ${userData.bio}, 
        ${analysis.summary}
      )
      RETURNING *;
    `;
    return result;
  } catch (error) {
    console.error("Erro ao persistir no Neon:", error);
    throw error;
  }
};