.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1401 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1401 demo

grafico:
	./bin/ara1401 grafico > assets/grafico.svg

serve:
	./bin/ara1401 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1401 grafico > /tmp/ara1401-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1401-grafico-check.svg
	./bin/ara1401 demo > /dev/null
	./bin/ara1401 plan exemplo/consulta.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
