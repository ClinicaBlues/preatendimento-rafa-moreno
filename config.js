/* ============================================================================
   DR. RAFAEL MORENO — PRÉ-CONSULTA ONLINE · arquivo de configuração
   ----------------------------------------------------------------------------
   Este é o ÚNICO arquivo que precisa ser editado no dia a dia.
   Altere apenas o que está entre aspas.
   ========================================================================== */

window.PRE_CONFIG = {

  // URL do robô (Google Apps Script "Pré-consulta Dr. Rafael Moreno", conta
  // contato.mediblues@gmail.com) que recebe a ficha e manda o resumo por e-mail
  // para rafaelmorenochaves01@gmail.com. Se ficar vazio, a ficha é enviada
  // pelo próprio paciente para o WhatsApp da clínica (whatsappEnvio).
  endpointUrl: "https://script.google.com/macros/s/AKfycbzcl0Ovkf9Cabooj-yISFZ2TwQT8lTVWceH-VADbPwlpQeCJ0KBifWl__Kzpw5_Kng_2w/exec",

  // Senha simples entre o site e o robô (igual à WRITE_KEY do Code.gs).
  writeKey: "rafael-pre-2026",

  doctorName: "Dr. Rafael Moreno",
  doctorShort: "Dr. Rafael",
  crm: "CRM-MG 91439 · RQE 70774",
  tagline: "Ortopedia e Traumatologia · Tratamento da dor",
  address: "Consultório: R. Padre Marinho, 165 · Santa Efigênia · Belo Horizonte / MG",
  online: "Também em Juiz de Fora, Itaúna e Santa Luzia, sob consulta",

  // Fotos (arquivos da pasta img/). Se não existirem, o site mostra as iniciais.
  photoRound: "img/perfil.jpg",
  photoHero:  "img/sobre.jpg",

  // WhatsApp da clínica (só dígitos: 55 + DDD + número)
  supportWhatsapp: "5531995979065",
  // Para onde a ficha vai quando não há robô configurado
  whatsappEnvio: "5531995979065",

  siteUrl: "https://rafaelmoreno.clinicablues.com.br/",

  // Link da política de privacidade (LGPD). Deixe "" se não houver.
  privacyUrl: ""
};
