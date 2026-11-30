# Vivendo o Passado 1.8.8 — preparação Android

- Sincroniza a versão Android com o projeto: `versionCode 22`, `versionName 1.8.8`.
- Adiciona workflow GitHub Actions manual e automático para compilar APK debug e disponibilizar como artefato.
- Build script aceita `--prepare-only`, para preparar os assets web antes da compilação CI.
- Não altera o catálogo (mantém 1.777 registros) nem declara APK compilado/testado nesta etapa.
