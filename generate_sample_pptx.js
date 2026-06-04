const pptxgen = require('pptxgenjs');

// Create a new Presentation
let pres = new pptxgen();

// 1. Title Slide
let slide1 = pres.addSlide();
slide1.background = { color: 'F1F1F1' };
slide1.addText('Sjøbadet', {
    x: 1, y: 1, w: '80%', h: 1,
    fontSize: 44, color: '003366',
    bold: true, align: 'center'
});
slide1.addText('Din guide til velvære og isbading', {
    x: 1, y: 2.2, w: '80%', h: 0.5,
    fontSize: 24, color: '666666',
    align: 'center'
});

// 2. Introduction
let slide2 = pres.addSlide();
slide2.addText('Hva er Sjøbadet?', { x: 0.5, y: 0.5, w: '40%', fontSize: 32, color: '003366', bold: true });
slide2.addText(
    'Sjøbadet er et fellesskap for alle som elsker havet, enten det er for en frisk dukkert i januar eller soling i juli. Vi tilbyr fasiliteter som gjør badeopplevelsen unik året rundt.',
    { x: 0.5, y: 1.5, w: '90%', fontSize: 18, color: '333333' }
);

// 3. Our Facilities
let slide3 = pres.addSlide();
slide3.addText('Våre Fasiliteter', { x: 0.5, y: 0.5, w: '40%', fontSize: 32, color: '003366', bold: true });
slide3.addText([
    { text: '• Moderne badstue med utsikt over fjorden' },
    { text: '• Garderober og dusjanlegg' },
    { text: '• Bryggeanlegg for enkel tilgang til sjøen' },
    { text: '• Oppholdsrom for sosiale sammenkomster' }
], { x: 0.5, y: 1.5, w: '90%', fontSize: 20, color: '333333', lineSpacing: 35 });

// 4. Membership Info
let slide4 = pres.addSlide();
slide4.addText('Medlemskap', { x: 0.5, y: 0.5, w: '40%', fontSize: 32, color: '003366', bold: true });
slide4.addText(
    'Som medlem får du ubegrenset tilgang til våre fasiliteter og blir en del av et inkluderende miljø.',
    { x: 0.5, y: 1.5, w: '90%', fontSize: 18, color: '333333' }
);
slide4.addTable([
    ['Type', 'Pris per år'],
    ['Enkeltmedlem', '1500,-'],
    ['Familie', '2500,-'],
    ['Student/Honnør', '800,-']
], { x: 0.5, y: 2.5, w: 9, rowH: 0.5, fill: 'F9F9F9', fontSize: 16, color: '333333', border: { pt: 1, color: 'CCCCCC' } });

// 5. Contact Info
let slide5 = pres.addSlide();
slide5.addText('Kontakt Oss', { x: 0.5, y: 0.5, w: '40%', fontSize: 32, color: '003366', bold: true });
slide5.addText('Har du spørsmål? Ikke nøl med å ta kontakt!', { x: 0.5, y: 1.5, w: '90%', fontSize: 18, color: '333333' });
slide5.addText('E-post: post@sjobadet.no\nWeb: www.sjobadet.no', {
    x: 0.5, y: 2.5, w: '90%',
    fontSize: 20, color: '003366',
    align: 'center', bold: true
});

// Save the Presentation
pres.writeFile({ fileName: 'Sjobadet_Presentasjon.pptx' })
    .then(fileName => {
        console.log(`Created file: ${fileName}`);
    })
    .catch(err => {
        console.error('Error creating presentation:', err);
    });
