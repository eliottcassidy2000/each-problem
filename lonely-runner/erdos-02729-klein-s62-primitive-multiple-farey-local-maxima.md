# S62: Primitive simultaneous local Farey maxima do not certify a global maximum

Source: [Klein S62](https://github.com/eliottcassidy2000/math/commit/9f39a21105d53b2eac3f72021f432c6f3135feef), chronological logical index 2729. The archived binding-first necessary test considers D=j(n-1)+1; its subgroup-hit bank passes all tested rungs. Here is an all-order explanation and a strictly stronger simultaneous construction. The preceding [S61 audit](https://github.com/eliottcassidy2000/each-problem/commit/87d6fa5e224962ac6cb614c64dc08dca68b82da5) separates primitive covering from the literal ILP. No primitive global exclusion follows from those solver statuses.

## Theorem

For n≥4, take any finite nonempty set of j≥2 whose D_j=j(n-1)+1 are pairwise coprime. There exists one primitive set S of exactly n-1 distinct positive integer speeds, covering each modulus q≤n (some speed is divisible by q), such that
F(t)=min_{s in S} ||st||
has a strict local maximum at every t_j=j/D_j of exact height j/D_j. Exactly two *same named* speeds bind at every such point.

For any q≤n put g=gcd(q,D_j), m=D_j/g≥2. The residues available to multiples of q are exactly the subgroup gZ/D_j. Multiplication by any unit permutes this subgroup. Its greatest centered distance is g floor(m/2)≥D_j/3>j, since n≥4. In particular even the strict safe-band test for every q and every unit rotation is automatic. This does not depend on a constitutive maximum choice.

Choose speed 1 and a speed v≡−1 modulo each D_j, v≡0 modulo n−1. These congruences are compatible because every D_j≡1 modulo n−1. Choose v>1. At every t_j both centered distances are j/D_j<1/2, with local slopes +1 and −v.

It suffices to cover H={floor(n/2)+1,...,n}: every q≤n divides some member of H. Speed v already covers n−1. For each q in H other than n−1 choose a speed w divisible by q and prescribe modulo each D_j
w ≡ j^{-1}g floor(D_j/(2g)).
Here gcd(j,D_j)=1, and the prescribed class is divisible by g; generalized CRT gives a simultaneous solution with w≡0 modulo q. Choose positive, distinct representatives avoiding 1 and v. Every such w has strictly larger centered distance at each t_j than j/D_j. There are 2+|H|−1≤n−1 chosen speeds; fill to n−1 with distinct speeds by the same prescription for q=1, shifting by the common period. The gcd is 1 because speed 1 is present. Continuity and the two opposite strict slopes yield a strict local maximum, with precisely the named binding pair. This proof also covers unbounded j; there are arbitrarily many pairwise-coprime rungs by recursively taking the next j equal to twice the product of previous D's.

Example n=7, j=2,26: D=13,157; S={1,2040,2044,4085,16331,3}. Both t=2/13 and 26/157 have exactly 1 and 2040 binding. The local heights differ, so at least the lower local maximum is not global. No global M= j/D_j assertion is made.

## Reproducible exact check

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,mod=(a,m)=>(a%m+m)%m;
function eg(a,b){if(!b)return [a,1n,0n];let [g,x,y]=eg(b,a%b);return [g,y,x-a/b*y]}
function crt(a,m,b,n){let [g,x]=eg(m,n);if((b-a)%g)throw Error("CRT");let l=m/g*n;return [mod(a+m*mod((b-a)/g*x,n/g),l),l]}
function make(n,J){let D=J.map(j=>j*(n-1n)+1n), s=[1n];let [v,P]=[0n,n-1n];for(let d of D)[v,P]=crt(v,P,d-1n,d);while(v<=1n)v+=P;s.push(v);
function add(q){let [w,p]=[0n,q];for(let i=0;i<D.length;i++){let d=D[i],g=gcd(q,d),r=mod(eg(J[i],d)[1]*g*(d/(2n*g)),d);[w,p]=crt(w,p,r,d)}while(w<=0n||s.includes(w))w+=p;s.push(w)}
for(let q=n/2n+1n;q<=n;q++)if(q!==n-1n)add(q);while(s.length<Number(n-1n))add(1n);
for(let q=1n;q<=n;q++)if(!s.some(w=>w%q===0n))throw Error("coverage");
for(let i=0;i<D.length;i++)for(let h=0;h<s.length;h++){let a=mod(s[h]*J[i],D[i]),b=a<D[i]-a?a:D[i]-a;if(h<2?b!==J[i]:b<=J[i])throw Error("owners")}return s}
let single=0,multi=0;for(let n=4n;n<=30n;n++)for(let j=2n;j<=30n;j++){make(n,[j]);single++}
for(let n=4n;n<=20n;n++)for(let j=2n;j<=10n;j++){let d=j*(n-1n)+1n,k=2n*d,e=k*(n-1n)+1n;make(n,[j,k,2n*d*e]);multi++}
console.log(single,multi); // 783 153
```

Three source-specific lenses: [fixed hexagonal Farey square-sum anchors](https://github.com/eliottcassidy2000/math/commit/235b911a2a73cb7f7ad7cedcd96587b1ee6fdd11) keep marked local compatibility separately from height; [prime-escaping CRT coverage](https://github.com/eliottcassidy2000/math/commit/757b7469cd014a63e4dc4674ad535806b0eb6ba1) keeps actual residue packets distinct from global density; [Gilbreath endpoint height-pins](https://github.com/eliottcassidy2000/math/commit/16a8b3c1c4d230351d6d7e8ab63961bec52a51c7) show why identifying a local read need not identify the entire history. Here even a bank of primitive, exact, two-owner contacts does not certify a global extremum. Compare [Gauss's dilated AP covering](https://github.com/eliottcassidy2000/each-problem/commit/6388af270af56d391c828418cac4f6ee28f5198a): that mechanism preserves a global value but is nonprimitive; the present mechanism is primitive but only local. The unrestricted Lonely Runner conjecture is not proved.
