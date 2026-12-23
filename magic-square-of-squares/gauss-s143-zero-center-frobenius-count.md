# S143 second extension — exact zero-center magic-square counts from elliptic Frobenius

**Proved character-sum and orbit formulas, finite exact controls.** This continues [S143's Frobenius-cube follow-up](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session143_frobenius_magic_followup_20261103/README.md), and is distinct from the global [degree-four polynomial-root obstruction](https://github.com/eliottcassidy2000/each-problem/commit/fb006ed0a3efe7ffc4ce10797df341fadf2a1099). For the global surface geometry see [Auel–Singer](https://arxiv.org/abs/2609.09351); here the counted object is the numerical field-valued grid, not its projective sign-root lifts and not a rational/integer-square solution.

Let F_q be a finite field of odd characteristic p, χ its quadratic character (χ(0)=0), and E:y²=x³−x with a_q=q+1−#E(F_q). A zero-center magic grid uses the nine values 0 and ±u,±v,±(u+v),±(u−v). If q≡3 mod4, a pair of opposite nonzero squares cannot exist, so there is no distinct square grid with center0. If q≡1 mod4, normalize v=u t with u a nonzero square. Then t,1+t,1−t must all be nonzero squares. Put
```
N_q = (q−11−a_q−4χ(2))/8 − e_q.
```
For characteristic p≥7, e_q=4 if χ(2)=χ(3)=1, else0. For p=5 use e_q=2 if χ(2)=1, else0 (±2 and ±1/2 coincide); for p=3 use e_q=0 (the excluded values already equal ±1). Then **N_q is the exact number of permitted t giving nine distinct square entries**. The number of ordered zero-center numerical square grids is (q−1)N_q/2; modulo grid dihedral symmetry it is (q−1)N_q/16.

### Proof

Over all t in F_q, sum the product
```
(1+χ(t))(1+χ(1+t))(1+χ(1−t)).
```
The constant contributes q, linear sums zero, and each quadratic pair sum is −1 because χ(−1)=1 and the two roots are distinct. For completeness for distinct α,β, transform x so (x−α)(x−β) is a square factor times y(y−1); the nontrivial sum −1 follows by counting solutions z²=y(y−1), equivalent (2y−1−2z)(2y−1+2z)=1, which has q−1 ordered factor choices. The cubic term sums to −a_q because χ(−1)=1 and the affine point-count contribution is 1+χ(t³−t). Hence the total is q−3−a_q.

At t=0,1,−1 the product contributions sum to 8+4χ(2). At every other t the product is either 8 or0. This gives (q−11−a_q−4χ(2))/8. Distinctness requires no pair cancellation between the four ± pairs. Once t≠0,±1, the only further possibilities are ±2,±1/2. For p≥7 those are four distinct values, simultaneously admitted iff χ(2)=χ(3)=1. The stated small-characteristic modifications follow directly by reduction. This proves the formula. Every allowed t and u square gives exactly one ordered grid by the magic template; D4 acts freely because entries are distinct. This use of Frobenius is an exact character-sum identity, not a numerical 3-to-5 analogy.

By the classical Hasse bound |a_q|≤2√q, N_q≥(q−47−2√q)/8, which is positive at every odd q≡1 mod4 with q≥65. This concerns field-valued grids only.

### Projectivized shape and the extra quarter-turn bit

Mod nonzero square scaling, the ratio t is retained. The grid D4 acts on it by {t,−t,1/t,−1/t}; central negation is absorbed by scaling. The first two nonidentity tests have no fixed allowable t, and the last fixes exactly t with t²=−1. If f_q counts the allowed such t, the exact number of projective shape classes is (N_q+f_q)/4. Thus the lost half-turn is not an independently divided factor: the extra stabilizer appears precisely on the admissible order-four addresses. When t²=−1, t can be square only if q≡1 mod8; then χ(1+t)=χ(1−t) and the remaining sign condition is an explicit quartic-character read of 2. This is a sharp finite-field symmetry distinction.

### Exact examples and cubic trace

At q=29,37,41, the counts are respectively 56,72,40 ordered grids, or 7,9,5 dihedral classes. The projective shape counts are 1,1,1, but q41's ratio bank has two fixed quarter-turn addresses; q29/q37 have none. The center-zero field F125 gives a_125=22, N=12, 744 ordered grids, exactly 93 dihedral classes and 3 projective shapes. E over F5 has a_5=−2 and the third trace recurrence a_125=a_5³−3·5·a_5=22, in agreement with the direct F125 count. This is precisely a Frobenius-cube route from S143, on a different fixed elliptic curve; no Hecke or Baby Monster intertwiner is inferred. The 93 count is 3·31 by the symmetry and ratio counts.

There is also a simple marked-field screen: exhaustive (c,u,v) over primes 17,...,61 shows no nine-distinct square grid at all over 17,19,23,31,43,47; all such grids over 29,37,41,53,61 have center0. The first prime field admitting a distinct nonzero-center grid is 59 (smaller primes below17 have too few distinct square residues). For example over F59 center1,u=11,v=14 gives:
```
12 35 15
4   1 57
46 26 49
```
The six rows/columns and two diagonals sum to3 modulo59; entries are roots squared with root grid (22,25,29;2,1,23;20,12,7). This latter finite check is not a claim of impossibility over all p greater than59. In an integer distinct grid, if none of the nine values collide mod one of 29,37,41,53,61, its center root must be divisible by that prime; at the six smaller excluded primes at least one collision is forced. This is a named arithmetic sieve, not a proof that all those congruences are jointly inconsistent.

## Reproduction

```js
function checkField(q,p,add,neg,mul,one=1){
 let sq=new Set;for(let x=1;x<q;x++)sq.add(mul(x,x));let chi=x=>x===0?0:sq.has(x)?1:-1;
 if(chi(neg(one))!==1)return {q,p,N:0,expected:0};
 let N=0,allow=0,trace=0,fix=0;let two=add(one,one),three=add(two,one),minus1=neg(one);
 for(let t=0;t<q;t++){
  let plus=add(one,t),minus=add(one,neg(t));let v=mul(mul(t,plus),minus);trace-=chi(v);
  if(t===0||plus===0||minus===0||chi(t)!==1||chi(plus)!==1||chi(minus)!==1)continue;
  allow++;
  let set=new Set([0,one,minus1,t,neg(t),plus,neg(plus),minus,neg(minus)]);
  if(set.size===9){N++;if(mul(t,t)===minus1)fix++}
 }
 let exc=p===3?0:p===5?(chi(two)===1?2:0):(chi(two)===1&&chi(three)===1?4:0);
 let expected=(q-11-trace-4*chi(two))/8-exc;
 if(N!==expected)throw Error(JSON.stringify({q,N,expected,trace,chi2:chi(two),exc}));
 return {q,p,N,allow,trace,chi2:chi(two),chi3:chi(three),exc,fix,arrays:N*(q-1)/2,dihedral:N*(q-1)/16,projective:(N+fix)/4};
}
let all=[];
for(let p=3;p<=1009;p+=2){
 let ok=true;for(let j=3;j*j<=p;j+=2)if(p%j===0){ok=false;break}
 if(ok){let mod=x=>(x%p+p)%p;all.push(checkField(p,p,(a,b)=>mod(a+b),a=>mod(-a),(a,b)=>a*b%p))}
}
console.log({primeChecks:all.length,small:all.filter(x=>x.q<=73)});
// F5[t]/(t^3+t+1), irreducible since no roots in F5.
const p=5,q=125;
function dig(a){return[a%p,Math.floor(a/p)%p,Math.floor(a/p/p)]}
function val(a){return (a[0]%p+p)%p+p*((a[1]%p+p)%p)+p*p*((a[2]%p+p)%p)}
function add(a,b){let x=dig(a),y=dig(b);return val(x.map((v,i)=>v+y[i]))}
function neg(a){return val(dig(a).map(v=>-v))}
function mul(a,b){let x=dig(a),y=dig(b),r=[0,0,0,0,0];for(let i=0;i<3;i++)for(let j=0;j<3;j++)r[i+j]+=x[i]*y[j];for(let j=4;j>=3;j--){r[j-3]-=r[j];r[j-2]-=r[j]}return val(r)}
console.log(checkField(q,p,add,neg,mul));
for(let p of [17,19,23,29,31,37,41,43,47,53,59,61,67,71,73]){
 let sq=new Set(Array.from({length:p},(_,i)=>i*i%p)),n=0,n0=0,mod=x=>((x%p)+p)%p;
 for(let c=0;c<p;c++)if(sq.has(c))for(let u=1;u<p;u++)for(let v=1;v<p;v++){
  let a=[u,-u-v,v,-u+v,0,u-v,-v,u+v,-u].map(x=>mod(x+c));
  if(new Set(a).size===9&&a.every(x=>sq.has(x))){n++;if(c===0)n0++}
 }
 console.log({p,n,n0})
}
```

168 prime-field checks plus direct F125 arithmetic, and all named small-prime numerical grids. The projective formula follows by the named D4 action; the integer problem and global point existence are not inferred. S143 polynomial C5 character bank, S57 decorated-square variety, S142 stabilizer Burnside count, and the old mod8 Pythagorean wedge give the four distinct archive lenses. The curve trace survives an explicitly defined character operation, which is what makes this a mathematical bridge rather than a resemblance of integers.
