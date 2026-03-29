const GAME_DATA_1 = [
    {
        id: "digestiu",
        title: "Aparell Digestiu",
        icon: "flask-conical",
        color: "var(--neon-green)",
        description: "Digereix aliments i absorbeix nutrients.",
        quizzes: [
            { type: "quiz", gameName: "Anatomia", question: "Quina vàlvula comunica l'estómac amb el duodè (intestí prim)?", options: ["Càrdies", "Pílor", "Trompa d'Eustaqui", "Vàlvula Ileo-cecal"], correctIndex: 1 },
            { type: "quiz", gameName: "Anatomia", question: "Quina part de l'intestí prim és la més llarga i presenta curvatures (nanses intestinals)?", options: ["Duodè", "Còlon", "Jejú", "Cec"], correctIndex: 2 },
            { type: "quiz", gameName: "Anatomia", question: "Quin òrgan produeix la bilis?", options: ["Pàncrees", "Vesícula biliar", "Fetge", "Estómac"], correctIndex: 2 },
            { type: "quiz", gameName: "Fisiologia", question: "Què conté la saliva per iniciar la digestió dels glúcids?", options: ["Àcid clorhídric", "Ptialina i amilasa", "Pepsina", "Bilis"], correctIndex: 1 },
            { type: "quiz", gameName: "Fisiologia", question: "Com s'anomenen els moviments musculars de l'esòfag per baixar l'aliment?", options: ["Batecs", "Retroalimentació", "Ones peristàltiques", "Contraccions sinovials"], correctIndex: 2 },
            { type: "quiz", gameName: "Fisiologia", question: "Quina és la funció de l'àcid clorhídric a l'estómac?", options: ["Mata bacteris i ajuda a degradar teixits durs", "Emulsiona els greixos", "Absorbeix aigua", "Transforma el quil en femta"], correctIndex: 0 },
            { type: "quiz", gameName: "Fisiologia", question: "On s'absorbeixen la major part dels nutrients cap a la sang?", options: ["A l'estómac", "A l'intestí prim (vellositats)", "Al còlon transvers", "A la faringe"], correctIndex: 1 },
            { type: "clinical", gameName: "Cas Clínic", symptoms: "Pacient amb dolor abdominal fort. Les proves mostren precipitats de colesterol que obstrueixen el conducte colèdoc.", options: ["Apendicitis", "Càlculs biliars", "Hemorroides", "Úlcera pèptica"], correctIndex: 1 },
            { type: "clinical", gameName: "Cas Clínic", symptoms: "Dolor intens a la fosa ilíaca dreta, febre i nàusees. Una inflamació d'un conducte cec de l'intestí gros que pot causar septicèmia si es perfora.", options: ["Apendicitis", "Gastroenteritis", "Còlera", "Anorèxia"], correctIndex: 0 },
            { type: "clinical", gameName: "Cas Clínic", symptoms: "Cremor d'estómac contínua causada per erosions de la paret de l'estómac a causa de l'excés de secreció àcida.", options: ["Càrries", "Bulímia", "Càlculs", "Úlcera pèptica"], correctIndex: 3 }
        ]
    },
    {
        id: "respiratori",
        title: "Aparell Respiratori",
        icon: "wind",
        color: "var(--neon-blue)",
        description: "Capta oxigen i allibera diòxid de carboni.",
        quizzes: [
            { type: "quiz", gameName: "Anatomia", question: "Com es diuen les dues membranes que envolten els pulmons per evitar el frec amb les costelles?", options: ["Meninges", "Pleures", "Aurícules", "Vellositats"], correctIndex: 1 },
            { type: "quiz", gameName: "Anatomia", question: "Què és la glotis?", options: ["Un os del nas", "L'espai entre les cordes vocals de la laringe", "El final de la tràquea", "Un conducte auditiu"], correctIndex: 1 },
            { type: "quiz", gameName: "Anatomia", question: "On finalitzen els capil·lars bronquials, on es formen unes expansions globoses?", options: ["Als cornets", "Als alvèols pulmonars", "A la laringe", "Al cor"], correctIndex: 1 },
            { type: "quiz", gameName: "Fisiologia", question: "Què li passa al diafragma durant la inspiració?", options: ["Descendeix per augmentar el volum de la caixa toràcica", "Ascendeix per buidar els pulmons", "Es relaxa completament", "Vibra per emetre sons"], correctIndex: 0 },
            { type: "quiz", gameName: "Fisiologia", question: "Comentant l'intercanvi gasós: quina és la distància entre l'aire alveolar i la sang del capil·lar?", options: ["Molt gran (2 centímetres)", "Molt petita (només 0,6 micres)", "Depèn de l'altura de la persona", "Gairebé 2 mm"], correctIndex: 1 },
            { type: "quiz", gameName: "Fisiologia", question: "Quina funció té el moc produït a les fosses nasals i tràquea?", options: ["Digerir l'aire", "Refredar l'aire que entra", "Retenir la pols i humitejar l'aire", "Crear la veu"], correctIndex: 2 },
            { type: "quiz", gameName: "Fisiologia", question: "Què conté la sang que arriba de l'artèria pulmonar cap als alvèols?", options: ["Sang rica en oxigen", "Sang pobre en oxigen i rica en CO2", "Només plasma sense gasos", "Molta glucosa"], correctIndex: 1 },
            { type: "clinical", gameName: "Cas Clínic", symptoms: "Sobtada contracció dels músculs bronquials per al·lèrgia, provocant forta sensació d'ofec.", options: ["Insuficiència respiratòria per tabac", "Asma bronquial", "Pneumònia", "Infart de pulmó"], correctIndex: 1 },
            { type: "clinical", gameName: "Cas Clínic", symptoms: "Dolor molt fort al pit. Un coàgul ha obstruït un vas sanguini al teixit d'un lòbul pulmonar (embòlia).", options: ["Edema pulmonar", "Emfisema", "Faringitis", "Infart de pulmó"], correctIndex: 3 },
            { type: "clinical", gameName: "Cas Clínic", symptoms: "Infecció bacteriana als pulmons originada pel pneumococ, omplint els alvèols de líquid i pus.", options: ["Tuberculosi", "Tos ferina", "Pneumònia (Pulmonia)", "Sinusitis"], correctIndex: 2 }
        ]
    },
    {
        id: "circulatori",
        title: "Aparell Circulatori",
        icon: "heart-pulse",
        color: "#ef4444",
        description: "Distribueix sang, oxigen i nutrients per tot el cos.",
        quizzes: [
            { type: "quiz", gameName: "Anatomia", question: "Quines són les cavitats superiors del cor responsables de rebre la sang de les venes?", options: ["Ventricles", "Aurícules", "Artèries Aortes", "Vàlvules Mitrals"], correctIndex: 1 },
            { type: "quiz", gameName: "Anatomia", question: "Quin vas sanguini porta la sang des del ventricle esquerre cap a tot el cos?", options: ["Vena Cava", "Artèria Pulmonar", "Vena Pulmonar", "Artèria Aorta"], correctIndex: 3 },
            { type: "quiz", gameName: "Anatomia", question: "A quina cavitat del cor arriba la sang rica en oxigen provinent dels pulmons?", options: ["Aurícula Esquerra", "Aurícula Dreta", "Ventricle Dret", "Només a les venes"], correctIndex: 0 },
            { type: "quiz", gameName: "Fisiologia", question: "Els vasos que intercanvien directament oxigen i nutrients amb les cèl·lules s'anomenen:", options: ["Artèries elàstiques", "Capil·lars", "Venes", "Artèries pulmonars"], correctIndex: 1 },
            { type: "quiz", gameName: "Fisiologia", question: "Per què les venes tenen vàlvules i les artèries no?", options: ["Per evitar el retrocés de la sang ja que hi ha menys pressió", "Per augmentar la pressió sanguínia", "Per transportar només oxigen", "Les artèries també en tenen"], correctIndex: 0 },
            { type: "quiz", gameName: "Fisiologia", question: "Quin tipus de cèl·lula sanguínia s'encarrega principalment del transport d'oxigen?", options: ["Plaquetes", "Leucòcits (Glòbuls blancs)", "Eritròcits (Glòbuls vermells)", "Limfòcits"], correctIndex: 2 },
            { type: "quiz", gameName: "Fisiologia", question: "Quina és la funció de les plaquetes (trombòcits)?", options: ["Respiració", "Coagulació de la sang i tancament de ferides", "Defensa contra bacteris", "Transport d'hormones"], correctIndex: 1 },
            { type: "clinical", gameName: "Cas Clínic", symptoms: "Obstrucció total d'una artèria coronària a causa d'una placa de colesterol, provocant la mort del teixit muscular cardíac per manca d'oxigen.", options: ["Anèmia", "Infart de Miocardi", "Arítmia", "Leucèmia"], correctIndex: 1 },
            { type: "clinical", gameName: "Cas Clínic", symptoms: "La pressió sanguínia sobre les parets de les artèries del pacient està constantment elevada per sobre de 140/90, fet que pot malmetre els vasos i el cor.", options: ["Hipòxia", "Trombosi", "Hipertensió Arterial", "Soplo cardíac"], correctIndex: 2 },
            { type: "clinical", gameName: "Cas Clínic", symptoms: "Dèficit crònic de ferro al cos, resultant en una quantitat insuficient d'hemoglobina en els glòbuls vermells (esgota fàcilment).", options: ["Hemofília", "Arterioesclerosi", "Anèmia", "Leucèmia"], correctIndex: 2 }
        ]
    },
    {
        id: "excretor",
        title: "Aparell Excretor",
        icon: "droplet",
        color: "var(--neon-purple)",
        description: "Filtra la sang i n'extreu els residus.",
        quizzes: [
            { type: "quiz", gameName: "Anatomia", question: "Quins conductes transporten l'orina des dels ronyons fins a la bufeta de l'orina?", options: ["Uretres", "Urèters", "Conductes de Santorini", "Trompes"], correctIndex: 1 },
            { type: "quiz", gameName: "Anatomia", question: "Quina part del ronyó presenta un aspecte granulós exterior i està l'estructura cridada Corpuscle de Malpighi?", options: ["Pelvis renal", "Zona medul·lar", "Càpsula de Bowman", "Zona cortical"], correctIndex: 3 },
            { type: "quiz", gameName: "Anatomia", question: "Una bossa dilatable amb capacitat d'entre 350 i 1500cm3 on s'emmagatzema l'orina abans de la micció:", options: ["Bufeta urinària", "Ronyó dret", "Calze renal", "Pròstata"], correctIndex: 0 },
            { type: "quiz", gameName: "Fisiologia", question: "L'orina té una alta concentració de quines substàncies de rebuig tòxiques generades en el cos?", options: ["Glucosa i proteïnes", "Urea i àcid úric", "Oxigen i ferro", "Lecitina"], correctIndex: 1 },
            { type: "quiz", gameName: "Fisiologia", question: "En quina etapa de la formació de l'orina l'aigua surt de la Nansa de Henle tornant a la sang per osmosi?", options: ["Filtració", "Segona reabsorció d'aigua", "Excreció pura", "Secreció glandular"], correctIndex: 1 },
            { type: "quiz", gameName: "Fisiologia", question: "Qui és l'encarregat (tot i tenir una importància rebaixada davant dels ronyons) de produir una 'orina molt diluïda' per ajudar a l'excreció a més de baixar la temperatura?", options: ["Glàndules gàstriques", "Cèl·lules ciliades", "Glàndules sudorípares (la suor)", "Pàncrees"], correctIndex: 2 },
            { type: "quiz", gameName: "Fisiologia", question: "Durant la filtració als ronyons, pot passar algun glòbul vermell o proteïna gran?", options: ["Sí, tot passa a la cápsula de Bowman", "No, els elements grans romanen als vasos capil·lars sanguinis", "Sí, per reabsorbir-se després", "No, els glòbuls vermells són tòxics"], correctIndex: 1 },
            { type: "clinical", gameName: "Cas Clínic", symptoms: "Dolor abdominal i lumbar terrible tipus còlic. Una eco mostra un precipitat sòlid (pedra) bloquejant i tancant un urèter.", options: ["Uretritis", "Cistitis", "Còlic Nefrític (Càlcul renal)", "Goll"], correctIndex: 2 },
            { type: "clinical", gameName: "Cas Clínic", symptoms: "Les analítiques revelen que els ronyons han deixat gairebé completament de poder separar la urea de la sang. Requereix iniciar sessions d'hemodiàlisi artificial.", options: ["Insuficiència Renal Crònica", "Ràbia", "Prostatitis", "Artritis"], correctIndex: 0 },
            { type: "clinical", gameName: "Cas Clínic", symptoms: "Inflamació de la paret de la bufeta urinària d'un pacient de causes bacterianes. Condueix a dolor agut i un augment involuntari i freqüent de miciions talls.", options: ["Hemofília", "Edema", "Cistitis", "Uretritis"], correctIndex: 2 }
        ]
    }
];
