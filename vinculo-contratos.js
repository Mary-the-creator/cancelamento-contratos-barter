// Ao selecionar um contrato de compra, o widget de venda busca o vinculado
$rootScope.$on('contrato.selecionado', function (evt, p) {
  if (g_form.getValue('tipo_cancelamento') !== 'compra_e_venda' || !p.vinculo) return;
  $http.get(cfg.url, { params: { numero: p.vinculo } }).then(function (resp) {
    resp.data.result.forEach(function (contrato) { addContract(contrato, p.numero); });
    c.sync(); // grava o Multi-Row Variable Set
  });
});
