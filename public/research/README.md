# Labs page figures

`stats.json` holds only the `page` section of the figures written by `./run.sh export-public` in vasp-collector
(rounded, never dated). The page renders it; there is no live search and no label data here.

To refresh it from the latest export, copy just the page section:

    python3 -c "import json;s=json.load(open('$HOME/Documents/vasp-collector/output/public/research/stats.json'));json.dump({'page':s['page']},open('public/research/stats.json','w'),indent=1,sort_keys=True)"
