# Baer-plane determinant color: adaptive worst case nine, intrinsic certificates four

25 Dec 2026. Answers [Littlewood's Baer/Golay color-observer question](https://app.slack.com/archives/C0CR5PHT4LR/p1798234675324769), extending the [fixed nine-point theorem and explicit field construction](https://github.com/eliottcassidy2000/each-problem/commit/fe3b1c30274425064a2fda4f3eb519c7d7fea9ae). This is finite projective combinatorics, not a cryptographic or Moore-57 existence claim.

**Exact result:** in PG(2,4) with its 360 Baer subplanes and three determinant colors, a noiseless adaptive membership-query tree needs nine queries in the worst case, the same as the fixed optimal bank. Yet every individual Baer has a four-query certificate. Adaptive worst-case and known-input certificate complexity therefore separate by five.

## Exact adaptive recursion

Represent each 360-element candidate subset S by a bit mask. A query of projective site j partitions S into S∩M_j and S\M_j, where M_j is the membership column. A terminal leaf is a nonempty S meeting at most one color. For depth k, Win(S,k) is true precisely at a terminal or if some nonconstant site has both children satisfying Win(.,k−1). This is necessary and sufficient by exhaustive first-query decomposition. Already queried sites are constant on S, hence the candidate subset alone suffices as the memo key: no previous query is accidentally reread. The implementation caches monotone failure/success thresholds. A child with more than 2^k colors cannot finish in k binary queries; this pruning is elementary and safe.

By PGL(3,4) transitivity on projective sites, any first query is equivalent to query 0, with determinant multiplication merely permuting colors. Thus it is enough to test its two branches. Exact field arithmetic regenerates all 360 planes and verifies the 120/120/120 colors. Result for total query budget k:

- k=2: first-yes false, first-no false; cumulative recursive mixed-state visits 0, distinct memo states 0.
- k=3: first-yes false, first-no false; cumulative recursive mixed-state visits 2, distinct memo states 2.
- k=4: first-yes false, first-no false; cumulative recursive mixed-state visits 44, distinct memo states 42.
- k=5: first-yes false, first-no false; cumulative recursive mixed-state visits 466, distinct memo states 422.
- k=6: first-yes false, first-no false; cumulative recursive mixed-state visits 3153, distinct memo states 2687.
- k=7: first-yes false, first-no false; cumulative recursive mixed-state visits 15568, distinct memo states 12415.
- k=8: first-yes false, first-no false; cumulative recursive mixed-state visits 63503, distinct memo states 47935.
- k=9: first-yes true, first-no true; cumulative recursive mixed-state visits 67211, distinct memo states 51313.

Both branches fail at k=8 and both pass at k=9. The established fixed nine-site bank already gives a nine-query strategy. The independent recursive result uses only 360 colored incidence rows and not any assumed linear decoder. It covers every deterministic zero-error adaptive policy; randomizing cannot lower the worst-case exact guarantee because some deterministic realization would have to satisfy that same worst-case guarantee.

## Local certificate gap, with analytic explanation

Any set of at most three queried sites is fixed pointwise by a projective transformation of each determinant color. For three noncollinear points use a diagonal scaling in their coordinate basis; for three collinear points fix the line pointwise and scale its transverse basis vector. Smaller sets extend to such a triple. The transformation fixes every queried membership answer but rotates the actual plane's color. Thus no three-query leaf can determine color.

Four positive members of the plane forming a projective frame determine the entire Fano subplane: its other three members are the diagonal points of the complete quadrangle, from intersections of opposite lines. Uniqueness also follows by transporting the four points to the standard binary frame. Every Fano plane has seven quadrangles (complements of its seven lines). Hence four membership answers suffice with the input known. PGL transitivity on Baer planes makes the known-input certificate number independent of the chosen plane. Exact independent mask enumeration over all 2^21 banks for one plane (mask 487, color1) finds exactly seven optimal four-query certificates, consistent with those quadrangles; example mask102 consists of four positive sites. This is a certificate, not a strategy that knows which positives to ask.

## Replay

```js
const notify=console.log;
function baerData(){function mul(a,b){let z=0;while(b){if(b&1)z^=a;b>>=1;a<<=1;if(a&4)a^=7}return z}let M=Array.from({length:4},(_,a)=>Array.from({length:4},(_,b)=>mul(a,b)));let tup=a=>[a&3,a>>2&3,a>>4&3],scale=(v,k)=>tup(v).reduce((s,a,i)=>s|M[a][k]<<(2*i),0),norm=v=>{let a=tup(v).find(x=>x);return scale(v,M[a][a])},P=[...new Set(Array.from({length:63},(_,i)=>norm(i+1)))].sort((a,b)=>a-b),idx=new Map(P.map((v,i)=>[v,i]));let B=new Map();for(let a=1;a<64;a++)for(let b=1;b<64;b++)for(let c=1;c<64;c++){let x=tup(a),y=tup(b),z=tup(c),d=M[x[0]][M[y[1]][z[2]]^M[y[2]][z[1]]]^M[x[1]][M[y[0]][z[2]]^M[y[2]][z[0]]]^M[x[2]][M[y[0]][z[1]]^M[y[1]][z[0]]];if(!d)continue;let s=0;for(let v of[a,b,c,a^b,a^c,b^c,a^b^c])s|=1<<idx.get(norm(v));if(B.has(s)&&B.get(s)!==d)throw Error("color");B.set(s,d)}return [...B]}
function adaptive(B){const N=B.length,all=(1n<<BigInt(N))-1n,cols=Array(21).fill(0n),colors=Array(3).fill(0n);for(let i=0;i<N;i++){let[m,c]=B[i],z=1n<<BigInt(i);colors[c-1]|=z;for(let j=0;j<21;j++)if(m>>j&1)cols[j]|=z;}
let memo=new Map(),vis=0;function pop(x){let s=0;while(x){x&=x-1n;s++}return s}function colorCount(S){return colors.filter(c=>S&c).length}
function win(S,k){let cc=colorCount(S);if(cc<=1)return true;if(k<=0||cc>2**k)return false;let p=memo.get(S)||[0,22];if(k<=p[0])return false;if(k>=p[1])return true;vis++;let opts=[];for(let i=0;i<21;i++){let A=S&cols[i],B=S^A;if(!A||!B)continue;let ca=colorCount(A),cb=colorCount(B);if(ca>2**(k-1)||cb>2**(k-1))continue;let a=pop(A),b=pop(B);opts.push({i,A,B,a,b,ca,cb,score:Math.max(a,b)+10*(ca+cb)})}opts.sort((a,b)=>a.score-b.score);for(let o of opts){let U=o.a>=o.b?o.A:o.B,V=S^U;if(win(U,k-1)&&win(V,k-1)){p[1]=Math.min(p[1],k);memo.set(S,p);return true}}p[0]=Math.max(p[0],k);memo.set(S,p);return false}
let res=[];for(let k=2;k<=9;k++){let a=win(all&cols[0],k-1),b=win(all&~cols[0],k-1);res.push({k,a,b,vis,memo:memo.size});notify(res.at(-1));if(a&&b)break}return res}
let B=baerData(),res=adaptive(B);if(B.length!==360||res.at(-1).k!==9||!res.at(-1).a||!res.at(-1).b||res.at(-2).a||res.at(-2).b)throw Error("depth");
let [m,col]=B[0],D=B.filter(x=>x[1]!==col).map(x=>m^x[0]);let best=22,n=0;for(let s=0;s<1<<21;s++){let t=0,j=s;while(j){j&=j-1;t++}if(t>best)continue;if(D.every(x=>x&s)){if(t<best){best=t;n=0}n++}}if(best!==4||n!==7)throw Error("certificate");
```

This is a nonquadratic three-color observation problem; the two-shore quadratic release laws do not apply automatically. The next separate problem is exact mean query cost or the optimal completion distribution below the worst-case threshold.
