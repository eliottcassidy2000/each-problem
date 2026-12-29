# All-m moving-mark plus-four obstruction for the two-apex source

Chronological index 5159, dated [orbit spectrum session](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/orbit_spectrum_session_20261103/README.md), [coverage proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/orbit_spectrum_session_20261103/coverage/NOTE.md). It explicitly left the all-m moving-mark exclusion open after m=3,...,10. This proof closes that precise restricted construction question, not Chan-Pak.

## Theorem
Let T_m=x->y->TT_m->x have m>=3 ascending old clones. For every possible feedback pair whose deletion leaves a transitive spine, and every suffix of new two-apex word letters preserving the old marked arcs and order, the completed tournament has H different from 3H(T_m)+4=3*2^m+7. In contrast the archived plus-two construction after moving a mark remains valid.

## Reduce arbitrary suffix length to two
The source's complete feedback-pair classification is immediate: deleting two clones leaves the triangle x,y,c; deleting x,y leaves the original spine; deleting one clone and one apex gives the other two spine charts. In alphabet c with bit 0 meaning first apex beats the vertex and bit 1 meaning the second beats it, and apex edge first->second, the possible prefixes are
```
2^m
A(i,j)=2 0^i 1^j
B(i,j)=1^i 3^j 2
i+j=m-1.
```
The original fixed pair 2^m is handled by the source's positive clone cone C1--C4, all m>=3. For A and B we prove that **every length-three suffix ending in a letter other than 3** already has H>6*2^(i+j)+7, for all i,j>=0, i+j>=2. The proof is a finite certificate over *infinite* parameter rectangles below.

Any trailing 3 is a sink (both apices and every earlier spine site beat it), so deleting all trailing 3s preserves H. If the remaining suffix has length >=3, retain its first two sites and its last non-3 site. The original prefix and those three sites form an induced subtournament. Hamilton-path insertion extends each distinct path on any induced subtournament to a distinct path (restrict back to recover it), so the original completed H exceeds the target. Only the empty suffix and suffixes of length 1 or 2 ending in a non-3 need equality tests. This argument does not use a strong-order cutoff or any asymptotic bound.

## Exact nonnegative clone coefficient certificate
A Hamilton path fixes one of the two orders of the apices. Every spine vertex then belongs to one of three slots before, between, or after the apices; within each slot the spine runs in increasing order. The first/last contact bits of each slot and whether it is empty decide legality. In either of the two long constant runs, the choice of occupied slots is a sufficient condition: given r occupied slots, the independent assignment count is U(i,r)=r! S(i,r). Thus for each family and fixed short suffix,
```
H(i,j)=sum_(r,s=0..3) c[r,s] U(i,r) U(j,s), c[r,s]>=0 integers.
```
No dependence on i,j survives in the skeleton coefficients. The four ontoness rows at i=0,1,2,3 are (1,0,0,0),(0,1,0,0),(0,1,2,0),(0,1,6,6), so exact counts at 16 small pairs determine c by triangular recursion. We counted those directly by enumerating slot assignments and independently cross-checked the inherited 36-state transfer: 2,048 exact equalities.

Partition each parameter into one of 0,1,...,7 or 8+ (81 rectangles, of which the three with i+j<2 are excluded). For n>=8, U(n,r)/2^n has lower vector (0,0,1-2/256,(3/2)^8-3+3/256) and upper vector (0,1/256,1,infinity). The r=3 lower bound holds because (3/2)^n-3+3/2^n is increasing for n>=1. For a fixed n<8 use its exact U(n,r)/2^n. Multiplying by the representative denominators 2^min(i,8), 2^min(j,8) allows all finite tests to use integers. Since c>=0, multiply and sum independently to bound H/2^(i+j).

The normalized target is 6+7/2^(i+j). For a rectangle with at least one tail coordinate its lower bound is 6, upper bound is 6+7/2^(i0+j0), where the representative i0 or j0 is 8. At fixed pairs both bounds are exact. For the 128 family/suffix combinations (empty and all lengths 1..3 ending non-3), the 9,984 rectangle checks yield:
* 9,507 strictly above the target, **including every length-three row**.
* 438 strictly below.
* 39 residual rectangles confined to seven family/suffix lanes. The exact coefficient formula on these residuals is as follows; M'=2^(i+j).
  * A suffix 0, i>=8,j=1: H=6M'+3.
  * A suffix 02, i>=8,j=0: H=6M'+3.
  * A suffix 31, all i,j: H=6M'+3.
  * A suffix 32, i>=8,j=0: H=6M'+5.
  * B suffix 0, i>=8,j=0: H=6M'+1.
  * B suffix 2, all i,j: H=6M'-1.
  * B suffix 31, i>=8,j=0: H=6M'+5.
All seven differ from 6M'+7. The universal A31 and B2 formulas follow by substituting U(n,1)=1,U(n,2)=2^n-2 for n>0 (and the n=0 row), with higher coefficients zero. The other five are single-variable linear expressions obtained in the identical way. This proves the stated all-m theorem.

## Reproducible certificate (standalone JS)
The code below implements the exact certificate with direct slot counting, not the strong-order cutoff. Infinity is only a sentinel for unbounded U(n,3)/2^n; every other comparison uses small exact integers.

```javascript
function need(x,msg){if(!x)throw Error(msg)}
function H(w){
  let n=w.length,total=0;
  for(let a=0;a<2;a++){
    let b=1-a,first=[-1,-1,-1],last=[-1,-1,-1];
    function rec(i){
      if(i===n){
        if(last[0]>=0&&((+w[last[0]]>>a)&1))return;
        if(last[1]>=0&&((+w[last[1]]>>b)&1))return;
        if(a===1&&last[1]<0)return;
        total++;return;
      }
      for(let s=0;s<3;s++){
        let f=first[s],old=last[s];
        if(f<0&&s>0&&!((+w[i]>>(s===1?a:b))&1))continue;
        if(f<0)first[s]=i;
        last[s]=i;rec(i+1);first[s]=f;last[s]=old;
      }
    }
    rec(0);
  }
  return total;
}
const U=n=>n===0?[1,0,0,0]:[0,1,2**n-2,3**n-3*2**n+3];
function coeff(f,w){
  let c=Array.from({length:4},()=>Array(4).fill(0));
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
    let h=H((f===1?"2"+"0".repeat(i)+"1".repeat(j):
                       "1".repeat(i)+"3".repeat(j)+"2")+w);
    for(let r=0;r<=i;r++)for(let s=0;s<=j;s++)
      if(r!==i||s!==j)h-=c[r][s]*U(i)[r]*U(j)[s];
    c[i][j]=h/(U(i)[i]*U(j)[j]);
    need(Number.isInteger(c[i][j])&&c[i][j]>=0,"coefficient");
  }
  return c;
}
const R=n=>n<8?{l:U(n),u:U(n)}:{
  l:[0,0,254,3**8-3*256+3],u:[0,1,256,Infinity]};
let words=[""];
for(let l=1;l<=3;l++)for(let x=0;x<4**l;x++){
  let w=x.toString(4).padStart(l,"0");
  if(!w.endsWith("3"))words.push(w);
}
let above=0,below=0,residual=0;
const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const special={
 "1:0":[[5,15,11,2],[9,27,21,4],[4,12,10,2],[0,0,0,0]],
 "1:02":[[9,31,30,8],[15,55,55,16],[6,23,25,8],[0,0,0,0]],
 "1:31":[[9,15,6,0],[15,27,12,0],[6,12,6,0],[0,0,0,0]],
 "1:32":[[9,23,18,4],[17,41,32,8],[6,16,14,4],[0,0,0,0]],
 "2:0":[[5,15,13,2],[13,33,25,4],[6,16,12,2],[0,0,0,0]],
 "2:2":[[5,11,6,0],[11,23,12,0],[6,12,6,0],[0,0,0,0]],
 "2:31":[[9,23,18,4],[17,41,32,8],[6,16,14,4],[0,0,0,0]]
};
for(let f of [1,2])for(let w of words){
  let c=coeff(f,w);
  for(let i=0;i<=8;i++)for(let j=0;j<=8;j++){
    if(i+j<2)continue;
    let a=R(i),b=R(j),lo=0,hi=0;
    for(let r=0;r<4;r++)for(let s=0;s<4;s++){
      if(c[r][s]===0)continue;
      lo+=c[r][s]*a.l[r]*b.l[s];
      let x=a.u[r],y=b.u[s];
      if(x&&y)hi+=c[r][s]*x*y;
    }
    let t=6*2**(i+j);
    if(lo>t+7){above++;continue}
    need(w.length<3,"three-letter suffix exceeds target");
    if(hi<t+(i<8&&j<8?7:0)){below++;continue}
    let key=f+":"+w;
    need(special[key]&&eq(c,special[key]),"residual matrix");
    need(key==="1:31"||key==="2:2"||
      (i===8&&j===(key==="1:0"?1:0)),"residual domain");
    residual++;
  }
}
need(above===9507&&below===438&&residual===39,"certificate totals");
console.log({above,below,residual});
```

Before the symbolic proof, a separate monotone-pruned 36-state prefix search covered all moving marks and suffixes through the cited strong-order cap for m=3,...,40, 136,327 processed prefixes and 101,449 over-target prunes. That corroborates rather than proves the infinite result; the rectangle certificate replaces the growing finite search.

## Limit
The obstruction does not rule out introducing a third apex, inserting into an interior spine position, or changing an old arc. It answers the specific open all-m suffix-and-re-mark question from the dated packet. It supplies a precise reason to seek a different physical operation, rather than a longer suffix bank.
