import re,glob
for f in sorted(glob.glob('js/*.js')):
    for i,l in enumerate(open(f,encoding='utf-8'),1):
        for m in re.finditer(r'window\.LOCK|MS\.cut=|orbit[+\-]?=|\bdir[+\-]?=(?!=)|\bface=dir|G\.st=\d+|outOf\(|function outOf|function walk|function stand|function sitIn|leaveVan|getOut',l):
            print(f[3:5],i,l[max(0,m.start()-70):m.end()+90].strip())
