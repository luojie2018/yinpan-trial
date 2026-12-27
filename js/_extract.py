import json, re, io
src = open('qimen_bundle.min.js', encoding='utf-8').read()
i = src.index('{title:"玄女十六字诀"')
# brace match, respecting strings
depth = 0
j = i
in_str = None
while j < len(src):
    ch = src[j]
    if in_str:
        if ch == '\\':
            j += 2
            continue
        if ch == in_str:
            in_str = None
    else:
        if ch in '"\'`':
            in_str = ch
        elif ch == '{':
            depth += 1
        elif ch == '}':
            depth -= 1
            if depth == 0:
                j += 1
                break
    j += 1
lit = src[i:j]
print('literal length', len(lit))
obj = json.loads(lit)   # JS object literal is valid JSON here? try
data = json.dumps(obj, ensure_ascii=False)
open('_xn16.json','w',encoding='utf-8').write(data)
print('keys', list(obj.keys()), 'blocks', len(obj['blocks']))
