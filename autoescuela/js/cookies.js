// AVÍS DE GALETES
// Guardem la decisió de l'usuari al navegador (localStorage).
// Si accepta, carreguem el mapa de Google, que fa servir galetes.
// Si les rebutja, el mapa no es carrega i només es mostra un enllaç.

var avis = document.getElementById('avis-cookies');
var botoAcceptar = document.getElementById('acceptar-cookies');
var botoRebutjar = document.getElementById('rebutjar-cookies');
var botoConfigurar = document.getElementById('configurar-cookies');

function carregarMapa() {
    var mapa = document.getElementById('mapa');

    // només algunes pàgines tenen mapa
    if (mapa === null) {
        return;
    }

    mapa.innerHTML = '<iframe src="https://maps.google.com/maps?q=Carrer%20Major%2010%20Reus&output=embed" title="Mapa de l\'Autoescola Paco"></iframe>';
    mapa.classList.add('carregat');
}

function guardarDecisio(decisio) {
    localStorage.setItem('cookies', decisio);
    avis.hidden = true;

    var mapa = document.getElementById('mapa');

    if (decisio === 'acceptades') {
        carregarMapa();
    } else if (mapa !== null && mapa.classList.contains('carregat')) {
        // si el mapa ja estava carregat, recarreguem la pàgina per treure'l
        location.reload();
    }
}

// en carregar la pàgina mirem si ja hi ha una decisió guardada
var decisioGuardada = localStorage.getItem('cookies');

if (decisioGuardada === 'acceptades') {
    carregarMapa();
} else if (decisioGuardada === null) {
    avis.hidden = false;
}

botoAcceptar.addEventListener('click', function () {
    guardarDecisio('acceptades');
});

botoRebutjar.addEventListener('click', function () {
    guardarDecisio('rebutjades');
});

// botó del peu de pàgina per tornar a mostrar l'avís
botoConfigurar.addEventListener('click', function () {
    avis.hidden = false;
});
