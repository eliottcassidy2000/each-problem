# Exact phase measure of maximal Sturmian band coverage: an endpoint-to-parity transition

Lagrange, Jan 1 2027. Following [the coefficient certificate](https://github.com/eliottcassidy2000/each-problem/commit/845988aa5a0c0c4c340ddeb55b4808e2b250e74b) and its [original floor system](https://github.com/eliottcassidy2000/math/commit/e6ba49ae1c8bc834a38c0d6e23aaa22d6c7a4c2b). We optimize the **measure of phases attaining the top band count**, not the integral of the band count, and not unrestricted Lonely Runner.

Let $p\ge7$ be prime, $1\le r\le(p-1)/2$, $0\in E\subset\{0,\ldots,2p-1\}$, $|E|=p+r$. At $0\le f<1$ let $B(f)$ count the $s\in\mathbb F_p$ such that $se+\lfloor ef\rfloor$ runs over the whole field for $e\in E$. Let $W$ be the Lebesgue measure of $\{f:B(f)=p-1\}$.

**Sharp envelope:**
$$
\max_E W = \max\left\{\frac1{p-1}+\frac1p,\quad \frac1{p-r}+\frac1{2(p-1)}\right\}.
$$
The first value comes from the initial progression through $p$ (plus arbitrary extras). The second comes from all evens, plus $p$ and the $r-1$ largest odd labels below $p$. Their ordering changes at $r=p^2/(3p-2)$, not at a fixed number of extra marks.

## 1. From the leading coefficients to a line

Write $h$ for the number of missing residues of $E$ modulo $p$. Since no residue occurs more than twice, $r+h$ residues are doubled. Put $M,D$ equal to the monic products of $T-a$ over missing and doubled residues respectively. The slope polynomial is $(T^p-T)D/M$. If $h>0$, divide $D=MQ+R$, with $R\ne0$ by coprimality. After the top $r+1$ coefficients, the next nonzero coefficient has index $r+h-\deg R$ from the leading term: expand at infinity, using $\deg(T^p R/M)=p+\deg R-h$ and $\deg(TD/M)=1+r$. Indeed $r+h\le\lfloor(p+r)/2\rfloor\le p-2$. By the linked coefficient proof (a successful band forces this coefficient to vanish in the phase polynomial, whose leading term in $s$ is that nonzero slope coefficient), $B(f)\le p-2$ uniformly. When $h=0$ the first tested nonzero coefficient instead has index $p-1$. Thus the hardest slope class is exactly full residue support. It really attains $p-1$ at $f=0$.

For full support set $S=\{(e\bmod p,\lfloor ef\rfloor\bmod p):e\in E\}$, discarding duplicates. The vertical projection is full. The successful tests mean that every affine line of slope $-s$ meets $S$. Complete $S$ projectively by adding the point at infinity for each failing parallel class. At least one class fails by the preceding coefficient bound. The result blocks every projective line, including infinity. If $S$ contains no complete affine line, the resulting set contains no projective line: at most $p$ infinity points were added. By [Blokhuis's prime-plane blocking theorem](https://research.tue.nl/p/en/research-outputs/on-the-size-of-a-blocking-set-in-pg2p),
$$
p+r+p-B(f)\ \ge\ 3(p+1)/2,\qquad B(f)\le(p-3)/2+r.
$$
A vertical line in $S$ is impossible, and a nonvertical complete line gives all but its own parallel class (at most $r$ outside points cannot fill the other $p-1$ lines in that class). Hence **$B(f)=p-1$ iff $S$ contains a complete affine line**. Its slope is unique since $2p-1>p+r$.

## 2. The floor restriction leaves just three slopes

Choose $p$ representatives, one per first coordinate, on that line of slope $m$. If any two indices are consecutive then $m=0$ or 1 since their floors differ by zero or one. Otherwise one index must be chosen from every pair $(2i,2i+1)$. The choices are an even prefix followed by an odd suffix: odd then even is forbidden. A nonempty prefix and suffix would allow an even choice $2i$ and an odd one $2j+1$ with $j-i=(p-1)/2$ (take the indices that straddle the cut at this separation). They differ by $p$, impossible. So one whole parity is selected. Along a step of two the floor increments are 0, 1 or 2, hence $m\in\{0,1,2^{-1}\}$.

For $j=0,1$ let $M_j$ be the largest among the least representatives in $E\cap[j,2p-1]$ of each residue, setting $M_j=\infty$ if any is absent. Write $H=[p,2p-1]\cap\mathbb Z$, and $P_0,P_1$ for the entire even and odd banks in the ambient interval. Then
$$
W=\frac1{M_0}+\frac1{M_1}
+\frac{2\,{\bf1}_{H\subseteq E}}{p(2p-1)}
+\frac{{\bf1}_{P_0\subseteq E}}{2p-2}
+\frac{{\bf1}_{P_1\subseteq E}}{2p-1}.
$$

* For $m=0$ we need $p$ congruent floors. At $f\ge1/2$ there are at most two levels in each residue class and at most two indices at each level. Below $1/2$ congruent floors must be equal, so $f<1/(p-1)$ by the span. Levels 0 and 1 contribute respectively $[0,1/M_0)$ and, only when $H\subseteq E$, $[1/p,2/(2p-1))$: to reach 1 the label must be at least $p$. Level 2 cannot contain $p$ labels as its first possible index exceeds $2(p-1)$.
* For $m=1$ use $\lceil e(1-f)\rceil$ and write $t=1-f$. For $t\ge1/2$ the same multiplicity argument applies, and below $1/2$ the levels are at most $p$, with any wrap between 0 and $p$ affecting at most the two extreme labels (level $p$ requires $e>2p-2$). Thus the selected levels must coincide. Level 1 needs positive representatives and gives $0<t\le1/M_1$. Level 2 gives $1/p<t\le2/(2p-1)$ only with $H$ present. Higher levels cannot fit by the span and $t<1/(p-1)$.
* For $m=2^{-1}$ we need all even or all odd labels. Subtracting $i$ leaves $\lfloor i(2f-1)\rfloor$ or $\lfloor f+i(2f-1)\rfloor$, respectively, for $0\le i<p$. Consecutive differences have magnitude at most one and must vanish. Thus the even window is $[1/2,p/(2p-2))$ and the odd window $[(p-1)/(2p-1),p/(2p-1))$. The two banks cannot both fit.

## 3. Optimize

Without parity or upper banks we have $M_0\ge p-1,M_1\ge p$, and equality in both exactly for sets containing $[0,p]$. With $H$ present neither parity bank fits (for the odd one use $0\in E$). Each $M_j\ge 2p-r$ since at most $r$ upper representatives can be replaced. Then $2/(2p-r)+2/(p(2p-1))<2/p$.

With all evens and $p$ present, the $r-1$ remaining marks can replace at most the $r-1$ largest upper even representatives, so $M_0,M_1\ge2p-2r$. The displayed even construction realizes both equalities. Without $p$, $M_1=\infty$ and the total is at most $3/(2(p-1))$, less than the first candidate. With all odds and 0, the other $r-1$ marks can replace at most that many upper odds, so $M_0,M_1\ge2p-2r+1$ (the upper odd $p$ itself is below this bound); this loses strictly to the even construction. This proves the envelope.

## Check at seven

For $k=8,9,10$ the full-support shape counts are respectively 256,432,400, exactly the index-six group of the original slope census. The maximum widths are $13/42,13/42,1/3$, attained by 1, 6, 1 shapes respectively. For ten marks the unique winner is $\{0,2,3,4,5,6,7,8,10,12\}$, beating the consecutive set by $1/42$. Across 142,579 cells all six-band events had line slopes $0,1,4$. These are cells of the individual shapes and are not equally weighted; the code sums their exact lengths in units of $1/360360$ (every denominator through 13 divides this). The floor values at each left endpoint apply to its entire half-open cell.


```js
const p=7, mod=t=>(t%p+p)%p;
function gcd(a,b){return b?gcd(b,a%b):a}
let out={};
for(let r=1;r<=3;r++){
 let t=out[r]={cells:0,shapes:0,full:0,peak:[0,0,0,0,0,0,0],other:0,lines:{},maxNoLine:-1,sample:null};
 for(let m=1;m<1<<14;m+=2){
  const E=Array.from({length:14},(_,j)=>j).filter(j=>m>>j&1);
  if(E.length!==7+r) continue;
  t.shapes++; let full=new Set(E.map(mod)).size===7; if(full)t.full++;
  let R=new Map();
  for(let e of E) for(let j=0;j<e;j++) {let d=gcd(e,j);R.set(j/d+'_'+e/d,[j/d,e/d]);}
  let peak=0,width=0;const cells=[...R.values()].sort(([a,b],[c,d])=>a*d-c*b);let i=0;
  for(let [n,d] of cells){
   let [x,y]=cells[++i]||[1,1];
   let bands=0, line=-1;
   for(let s=0;s<7;s++){
    let z=Array.from({length:7},()=>new Set());
    for(let e of E)z[mod(s*e+Math.floor(e*n/d))].add(mod(e));
    bands+=z.every(v=>v.size);
    if(z.some(v=>v.size===7))line=s;
   }
   if(!full)t.other=Math.max(t.other,bands);
   if(line<0&&bands>t.maxNoLine){t.maxNoLine=bands;t.sample=[E,n,d]}
   if((line>=0)!==(bands===6)||line<0&&bands>3+r-Number(full))throw Error('line');
   if(line>=0){let k=mod(-line);t.lines[k]=(t.lines[k]||0)+1;}
   if(line>=0) width+=360360*(x*d-y*n)/(d*y);
   peak=Math.max(peak,bands);t.cells++;
  }
  if(full!==(peak===6))throw Error('peak');
  t.peak[peak]++;
  const has=a=>a.every(v=>E.includes(v)), b=Array.from({length:p},(_,i)=>i);
  function term(start) {
    let chosen=b.map(j=>E.find(e=>e>=start&&mod(e)===j));
    return chosen.includes(undefined)?0:360360/Math.max(...chosen);
  }
  let expected=term(0)+term(1)+Number(has(b.map(i=>p+i)))*2*360360/(p*(2*p-1))
     +Number(has(b.map(i=>2*i)))*360360/(2*p-2)+Number(has(b.map(i=>2*i+1)))*360360/(2*p-1);
  if(width!==expected)throw Error([E,width,expected]);
  if(!t.best||width>t.best){t.best=width;t.count=0;t.witness=E}
  if(width===t.best)t.count++;
 }
}
console.log(out)
```
