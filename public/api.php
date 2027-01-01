<?php // API usada pelo aplicativo React Native
require __DIR__ . '/../includes/lib.php';
header("Content-Type: application/json; charset=utf-8");
function sair_com(int $codigo, $dados): void { http_response_code($codigo); echo json_encode($dados, JSON_UNESCAPED_UNICODE); exit; }
$rota = $_GET["r"] ?? "";
$post = $_SERVER["REQUEST_METHOD"] === "POST";
// Só aceita JSON: um formulário de outro site não consegue enviar esse tipo.
if ($post && !str_starts_with($_SERVER["CONTENT_TYPE"] ?? "", "application/json")) sair_com(415, ["erro" => "Envie JSON."]);
$dados = $post ? (json_decode(file_get_contents("php://input"), true) ?: []) : [];
if ($rota === "entrar" && $post) {
    $u = q("SELECT id,nome,senha,papel FROM usuarios WHERE email=?", [(string)($dados["email"] ?? "")])->fetch();
    if (!$u || !password_verify((string)($dados["senha"] ?? ""), $u["senha"])) { sleep(1); sair_com(401, ["erro" => "E-mail ou senha incorretos."]); }
    session_regenerate_id(true); unset($u["senha"]); $_SESSION["u"] = $u; sair_com(200, $u);
}
if ($rota === "sair" && $post) { $_SESSION = []; session_destroy(); sair_com(200, ["ok" => true]); }
if ($rota === "eu") sair_com(200, usuario() ?? ["nome" => null]);
if ($rota === "precos" && !$post) {
    $busca = "%" . addcslashes(trim((string)($_GET["busca"] ?? "")), "%_\\") . "%";
    sair_com(200, q("SELECT produto,loja,valor,data FROM precos WHERE produto LIKE ? ORDER BY produto, valor", [$busca])->fetchAll());
}
if ($rota === "precos") {
    if (!usuario()) sair_com(401, ["erro" => "Faça login."]);
    $p = trim((string)($dados["produto"] ?? "")); $l = trim((string)($dados["loja"] ?? "")); $v = (float)str_replace(",", ".", (string)($dados["valor"] ?? ""));
    if ($p === "" || $l === "" || $v <= 0 || $v > 99999) sair_com(422, ["erro" => "Informe produto, loja e um preço maior que zero."]);
    q("INSERT INTO precos (produto,loja,valor,data) VALUES (?,?,?,CURDATE()) ON DUPLICATE KEY UPDATE valor=VALUES(valor), data=VALUES(data)", [mb_substr($p, 0, 80), mb_substr($l, 0, 80), $v]);
    sair_com(201, ["ok" => true]);
}
sair_com(404, ["erro" => "Rota não encontrada."]);
