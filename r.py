import re
def L(n):
    import glob
    return open(glob.glob(f'js/{n}-*.js')[0],encoding='utf-8').read().split('\n')
def show(n,a,b=None,w=1500):
    for i in range(a,(b or a)+1): print(f'[{n}:{i}]',L(n)[i-1][:w])
def find(n,pat,w=1500):
    for i,l in enumerate(L(n),1):
        if re.search(pat,l): print(f'[{n}:{i}]',l[:w])
