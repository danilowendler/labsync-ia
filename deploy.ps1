# Script de Deploy para GitHub
# Execute este arquivo com: .\deploy.ps1

Write-Host "🚀 Iniciando deploy do LabSync AI..." -ForegroundColor Cyan

# Remover .git antigo se existir
if (Test-Path ".git") {
    Write-Host "🗑️ Removendo repositório Git antigo..." -ForegroundColor Yellow
    Remove-Item -Path ".git" -Recurse -Force
}

if (Test-Path "libs\.git") {
    Write-Host "🗑️ Removendo .git de libs..." -ForegroundColor Yellow
    Remove-Item -Path "libs\.git" -Recurse -Force
}

# Inicializar Git
Write-Host "📦 Inicializando repositório Git..." -ForegroundColor Green
git init

# Adicionar todos os arquivos
Write-Host "📂 Adicionando arquivos..." -ForegroundColor Green
git add .

# Verificar arquivos adicionados
Write-Host "`n📋 Arquivos que serão commitados:" -ForegroundColor Cyan
git status --short

# Fazer commit
Write-Host "`n💾 Fazendo commit..." -ForegroundColor Green
git commit -m "Initial commit - LabSync AI Simulator completo"

# Adicionar remote
Write-Host "`n🔗 Conectando ao GitHub..." -ForegroundColor Green
git remote add origin https://github.com/pedromuzel/labsyncai.git

# Renomear branch para main
git branch -M main

# Push para GitHub
Write-Host "`n🚀 Enviando para GitHub..." -ForegroundColor Green
git push -u origin main --force

Write-Host "`n✅ Deploy concluído!" -ForegroundColor Green
Write-Host "🌐 Acesse: https://github.com/pedromuzel/labsyncai" -ForegroundColor Cyan
Write-Host "`n📝 Próximo passo:" -ForegroundColor Yellow
Write-Host "   1. Vá em Settings → Pages" -ForegroundColor White
Write-Host "   2. Selecione branch 'main' e folder '/ (root)'" -ForegroundColor White
Write-Host "   3. Clique Save" -ForegroundColor White
Write-Host "   4. Aguarde 2 minutos" -ForegroundColor White
Write-Host "   5. Acesse: https://pedromuzel.github.io/labsyncai/" -ForegroundColor Cyan

