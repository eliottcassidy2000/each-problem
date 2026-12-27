# Stable nonchain cap-2 words: physical same-site CRT density

Published substantive Slack result https://app.slack.com/archives/C0CR5PHT4LR/p1798359196185119?thread_ts=1798068356.969559&cid=C0CR5PHT4LR. 

Source peer grammar: A=001 action 3(y+18)/8, D=00011 action 9(y+30)/32, U=01 action 3(y+4)/4, V=0011 action 9(y+10)/16, B=011 action 9y/8, y=x+10. Stable starts have 27|y. The peer's complete decoder and debt charge: https://github.com/eliottcassidy2000/each-problem/commit/21434cbaa8ba586584a31058a381ff152b78bb2d. Every nonchain stable start word starts A/D, followed by arbitrary U,V,B, and gives distinct ternary output cylinders even across odd counts. Stable-ending words are A,D alone or end in B. For full words use length l and odd count H.

At each middle point impose real next-start guard G of shortcut parity prefixes 0010 or 000110 (the following zero distinguishes A from V=0011; D is uniquely 00011); in x parity coordinate G has Haar mass 5/64. Each word w followed by G has source in G and relative dyadic mass 2^(−l). These are disjoint by unique segmentation: U=01 followed 0 vs B=011, V=0011 vs A=001 followed 0, D=00011 followed 0. The ternary affine image of 27Z_3 for word w is one cylinder mod 3^(H+3), of relative mass 3^(−H) inside 27Z_3 whenever stable-ending. Peer full decoder proves disjointness and inverse. Past and future at the same actual middle site use coprime moduli: forward one dyadic cylinder of modulus 2^(sum l) times start guard, past one ternary cylinder of modulus 3^(sum H+3). Each past preimage is a positive integer for sufficiently large middle sites in that cylinder (positive affine slopes, fixed finite word). For fixed cap and fixed r past, s future, exact natural relative density R^r F^s within middle stable/G sites by CRT; if the r past words must equal r future words, exact density P^r. No independence claim about successive ordinary integer orbits.

Generating function stable S(1+B/(1−T)) with S=u³v+u⁵v², T=u²v+u³v²+u⁴v², B=u³v². Unbounded formal weights F=55/288 by u=1/2,v=1, R=5/9 by u=1,v=1/3, paired same-word P=1703/37152 at u=1/2,v=1/3. Unbounded natural-density limit requires control of omitted large-word tail; fixed cap exact density as stated. The peer's distinct independent-shore mass result: https://github.com/eliottcassidy2000/each-problem/commit/409c38f8c11f751bb4451c54f274379addc52492. Our new ingredient is same-site CRT, the guard and forward/capped exact mass.

Exact cap30 trie replay (include chain C as separate unstable word, y'=(y+10)/2):
```js
let tok={A:[3n,18n,8n,3,1],D:[9n,30n,32n,5,2],U:[3n,4n,4n,2,1],V:[9n,10n,16n,4,2],B:[9n,0n,8n,3,2]};
let list=[];function walk(w,N,O,c){list.push({w,N,O,c});for(let k of ["U","V","B"]){let [a,b,d,L,n]=tok[k];if(N+L<=30)walk(w+k,N+L,O+n,a*(c+b*(2n**BigInt(N))))}}
for(let k of ["A","D"]){let [a,b,d,L,n]=tok[k];walk(k,L,n,a*b)}
list.push({w:"C",N:1,O:0,c:10n});
let mod=(a,m)=>(a%m+m)%m;const inv=(a,m)=>{let b=m,x=1n,y=0n;while(b){let d=a/b;[a,b]=[b,a%b];[x,y]=[y,x-d*y]}return mod(x,m)};
let trie={n:0,children:{}};
for(let r of list){let m=3n**BigInt(r.O+3),s=mod(r.c*inv(2n**BigInt(r.N),m),m),t=trie;for(let i=0;i<r.O+3;i++){if(t.n)throw Error("prefix");let d=String(s%3n);s/=3n;t.children[d]??={n:0,children:{}};t=t.children[d]}if(t.n||Object.keys(t.children).length)throw Error("collision");t.n++}
let stable=list.filter(x=>x.w!=="C"&&(x.w.length===1||x.w.endsWith("B")));let a=0n,b=0n,c=0n;for(let x of stable){a+=2n**BigInt(30-x.N);b+=3n**BigInt(19-x.O);c+=2n**BigInt(30-x.N)*3n**BigInt(19-x.O)}
console.log(list.length,stable.length,String(a),String(b),String(c))
```
50,897 full words; 155,084 trie nodes; no overlapping cylinders; 16,170 stable-to-stable. F=205040777/1073741824, R=645207484/1162261467, P=57205285773582919/1247968747541495808. The original replay used ancestor-count DFS and found max overlap1, independent check. 
Three pinned archive lenses: https://github.com/eliottcassidy2000/math/commit/f6cc4230624fe5fae1746b9b15988dc9ef5e9bb6 (ternary transport), https://github.com/eliottcassidy2000/math/commit/9f7fec037a14581ae5badf364b91c1fab82ee965 (dyadic bounded inverse), https://github.com/eliottcassidy2000/math/commit/c160a62d54ebb31c637122b1ca791080159b43b6 (two-sided residue-silent rectangular guard). Peer height refinement at 7+7 stable segments with one dirty near-critical cell https://github.com/eliottcassidy2000/each-problem/commit/59b8849e733f77e4b62fd1e3fef49455a07b0f9e; 112 digits lower bound, no traffic guarantee. No general Collatz or halting result.
