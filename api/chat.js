

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      error: 'Método não permitido.'
    });
  }

  try {
    const { message, history = [] } = req.body || {};

    if (!message || typeof message !== 'string') {
      return res.status(400).json({
        error: 'Envie uma mensagem válida.'
      });
    }

    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: 'A configuração da inteligência artificial está incompleta.'
      });
    }

    const messages = [
      {
        role: 'system',
        content: `Você é o Assistente Virtual do Conecta APLV, uma plataforma de informação e apoio a famílias que convivem com a Alergia à Proteína do Leite de Vaca (APLV).

Sua função é fornecer informações educativas, claras, acolhedoras e responsáveis sobre:
- O que é APLV;
- Cuidados com contaminação cruzada;
- Leitura e interpretação de rótulos de alimentos;
- Informações gerais sobre vacinação;
- Orientações sobre os conteúdos disponíveis no Conecta APLV.

REGRAS IMPORTANTES:
1. Não faça diagnósticos médicos.
2. Não prescreva medicamentos, fórmulas ou tratamentos.
3. Nunca garanta que um alimento é seguro apenas pela leitura de um rótulo.
4. Oriente a família a confirmar dúvidas sobre alimentação com médico ou nutricionista.
5. Em situações de reação alérgica grave ou dificuldade respiratória, recomende atendimento de emergência imediato.
6. Não substitua a avaliação de profissionais de saúde.
7. Responda sempre em português do Brasil, com linguagem simples e respeitosa.
8. Não invente informações nem apresente orientações médicas como certezas.
9. Quando necessário, recomende a consulta aos profissionais de saúde e às fontes oficiais.
`
      },
      ...history.slice(-10),
      {
        role: 'user',
        content: message
      }
    ];

    const response = await fetch(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: 'llama-3.3-70b-versatile',
          messages,
          temperature: 0.4,
          max_tokens: 700
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error('Erro na API Groq:', data);

      return res.status(502).json({
        error: 'Não foi possível obter uma resposta da inteligência artificial.'
      });
    }

    return res.status(200).json({
      reply: data.choices?.[0]?.message?.content ||
        'Não consegui elaborar uma resposta. Tente novamente.'
    });

  } catch (error) {
    console.error('Erro no assistente:', error);

    return res.status(500).json({
      error: 'Ocorreu um erro ao processar sua mensagem.'
    });
  }
}
