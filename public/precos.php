<?php require __DIR__ . '/../includes/lib.php'; $erro = '';
if (conferir_post()) { exigir_login();
  $p = trim($_POST['produto'] ?? ''); $l = trim($_POST['loja'] ?? ''); $v = (float)str_replace(',', '.', $_POST['valor'] ?? '');
  if ($p === '' || $l === '' || $v <= 0 || $v > 99999) $erro = 'Informe produto, loja e um preço maior que zero.';
  else { q('INSERT INTO precos (produto,loja,valor,data) VALUES (?,?,?,CURDATE()) ON DUPLICATE KEY UPDATE valor=VALUES(valor), data=VALUES(data)', [mb_substr($p, 0, 80), mb_substr($l, 0, 80), $v]); ir('precos.php'); }
}
$busca = trim($_GET['busca'] ?? ''); $g = [];
foreach (q('SELECT * FROM precos WHERE produto LIKE ? ORDER BY produto, valor', ['%' . addcslashes($busca, '%_\\') . '%']) as $r) $g[$r['produto']][] = $r;
topo('Comparar preços', 'rio'); if ($erro) echo '<p class="aviso">' . e($erro) . '</p>'; ?>
<form class="linha"><input name="busca" value="<?= e($busca) ?>" placeholder="Qual produto?" aria-label="Produto"><button>Buscar</button></form>
<div class="grade"><?php foreach ($g as $nome => $ls): $max = end($ls)['valor']; ?><article class="cartao"><h3><?= e($nome) ?></h3>
<?php foreach ($ls as $i => $r): ?><div class="preco<?= $i ? '' : ' menor' ?>"><span><?= e($r['loja']) ?><small> em <?= date('d/m', strtotime($r['data'])) ?></small></span><strong><?= rs($r['valor']) ?></strong><i style="width:<?= round($r['valor'] / $max * 100) ?>%"></i></div><?php endforeach ?>
<?php if (count($ls) > 1) echo '<p class="ok">Você economiza ' . rs($max - $ls[0]['valor']) . ' em ' . e($ls[0]['loja']) . '.</p>'; ?></article><?php endforeach ?></div>
<?php if (!$g) echo '<p>Nenhum preço encontrado.</p>'; if (usuario()): ?><form method="post" class="cartao estreito"><?= campo_token() ?><h2>Informar um preço</h2><label>Produto<input name="produto" required maxlength="80"></label><label>Loja<input name="loja" required maxlength="80"></label><label>Preço<input name="valor" inputmode="decimal" required></label><button>Salvar preço</button></form><?php endif; fim();
