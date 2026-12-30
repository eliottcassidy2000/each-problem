# S359 transfer: exact runner-up spectral peak, with a 3-divisibility transition

30 December 2026. **Proved** for all odd circulant tournaments of order n≥7. This ranks the maximum imaginary Fourier mode, not Hamilton path counts or total spectral concentration.

The archived [S359 root-sign phase synthesis](https://github.com/eliottcassidy2000/math/commit/f988d1bb9ddebad1d704f990060b9df559602df8) asks for an orbit-invariant Fejér/Paley phase profile. Transfer 1549 already gave the [one-flip additive-energy wall](https://github.com/eliottcassidy2000/each-problem/commit/5e04b8144042f7c42dbf35bd90566ea6e33958be). Here the observable is the largest individual nontrivial Fourier mode, and composite orders have a genuinely different second rung.

Let n=2m+1, S choose exactly one of d,−d for each 1≤d≤m, signs σ_d=±1, and let

    P(S)=max_{1≤k<n}|Σ_{d=1}^m σ_d sin(2πkd/n)|.

The full adjacency eigenvalue is −1/2+i times the signed sine sum. Let I be the unit orbit of {1,...,m}, and define x=π/(2n), U=cot(x)/2.

## 1. Character ceilings and unit mutation

For a frequency of additive order q=n/gcd(k,n), set r=n/q. The nonzero residue angles modulo q repeat r times over the full signed circle. Pairing antipodal entries gives an exact absolute-sine ceiling

    C_r = (r/2)cot(rx).

Equality fixes every sign whose sine is nonzero, while the (r−1)/2 zero-sine root pairs are arbitrary. Since t cot(t) decreases on (0,π/2), C_r decreases strictly with r. In particular the global peak U is attained exactly by I: a unit frequency must be sign-aligned, which is the interval after multiplying coordinates by that frequency (or its negative).

For each unit frequency the shortest sine weight is sin(π/n)=sin(2x), unique among the m pairs. Indeed the sorted absolute weights are sin(πj/n), j=1,...,m. If S is not an interval-unit board, the deficit at every unit frequency is at least twice this shortest weight. Therefore unit peaks are bounded by

    U−2 sin(2x).

Equality is exactly a unit image of the interval with its last pair m flipped. This board really is noninterval: for n≥13 transfer 1549 proves a strictly positive additive-energy deficit for every one-pair flip; n=7,11 are checked immediately by the finite unit orbit. The argument extends to nonunit frequencies without pretending that they have the same character weights.

## 2. Exact 3→5 transition of the runner-up

Let n be odd, n≥7, and exclude I. Then

    max P(S) = (3/2)cot(3x),       if 3|n,
               (1/2)cot(x)−2 sin(2x), otherwise.

For 3|n, the order n/3 characters have the highest nonunit ceiling. Put u=cot x. The difference U−C_3 is 4u/(3u²−1), strictly less than 2sin(2x)=4u/(u²+1) because u²>1. Thus the entire second rung is at the nonunit mode. These saturated sign choices cannot be interval-unit boards: since m≥q=n/3, the interval contains a full q-residue block, encountering both sine signs for every character of order q. Unit multiplication preserves that obstruction. Consequently C_3 is attained outside I.

If 3∤n and n is composite, the least proper frequency divisor is r≥5. By monotonicity its ceiling is at most C_5 (even when 5 is not a divisor). The identity

    U−C_5=4u(5u²−3)/(5u⁴−10u²+1)

is strictly larger than 4u/(u²+1), because the cross-multiplied difference is 12u²−4>0. The denominator is positive in this range (5x≤π/6). Thus every nonunit peak is strictly below the one-flip wall. Prime n has no nonunit frequency. This proves the formula in every case.

## 3. Exact maximizer unit-orbit multiplicity when 3 divides n

Write n=3q. Precisely 2φ(q) labeled sign boards attain the runner-up: each oriented frequency of order q prescribes the signs of all nonzero sine roots and leaves one zero root pair ±q free. Distinct oriented frequency choices have distinct prescribed patterns. To see this, if two coincide, a unit multiplier w mod q fixes {1,...,(q−1)/2}. Its residue sum is (q²−1)/8, a unit modulo the odd q, so w=1.

The reduction of units modulo n onto units modulo q is surjective; its kernel exchanges the two zero-root choices iff it contains a multiplier that is 1 mod q and −1 mod 3. By CRT this holds exactly when 3∤q. Therefore

    3|n, 9∤n: one unit orbit of runner-up boards,
    9|n: two unit orbits of runner-up boards.

The two in the second line have stabilizer order 3, by their size φ(q) and φ(n)=3φ(q). If 3∤n there is exactly one unit orbit of runner-up boards from the last-pair mutation. These are unit-orbit assertions; more general abstract graph isomorphisms are a separate question.

## 4. Numerical replay of the closed-form peak and exact orbit counts

All 65,528 sign charts across odd n=7,...,31 (m=3,...,15; including interval boards); the trigonometric comparisons are algebraic above, not inferred from approximation. The following short JS replay uses floating values only to compare to the proved exact formula and computes unit orbits exactly.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let n=7;n<=31;n+=2){
 let m=(n-1)/2, I=new Set, sins=Array.from({length:m+1},(_,k)=>
   Array.from({length:m},(_,j)=>Math.sin(2*Math.PI*k*(j+1)/n)));
 for(let u=1;u<n;u++)if(gcd(u,n)===1){let s=0;for(let j=1;j<=m;j++)if(u*j%n>m)s|=1<<(j-1);I.add(s)}
 let best=-1,W=[];
 for(let s=0;s<(1<<m);s++)if(!I.has(s)){
  let P=0;for(let k=1;k<=m;k++){let v=0;
   for(let j=0;j<m;j++)v+=((s>>j&1)?-1:1)*sins[k][j];
   P=Math.max(P,Math.abs(v));
  }
  if(P>best+1e-8){best=P;W=[s]}else if(Math.abs(P-best)<1e-8)W.push(s);
 }
 let expected=n%3===0?1.5/Math.tan(3*Math.PI/(2*n)):
    .5/Math.tan(Math.PI/(2*n))-2*Math.sin(Math.PI/n);
 if(Math.abs(best-expected)>1e-7)throw Error("peak");
 let unseen=new Set(W),orbits=0;
 while(unseen.size){
  let s=unseen.values().next().value,A=Array.from({length:m},(_,j)=>
    (s>>j&1)?n-j-1:j+1);
  for(let u=1;u<n;u++)if(gcd(u,n)===1){let t=0;
   for(let a of A){let v=a*u%n;if(v>m)t|=1<<(n-v-1)}unseen.delete(t);
  }
  orbits++;
 }
 if(orbits!==(n%9===0?2:1))throw Error("orbits");
 if(n%3===0 && W.length!==2*Array.from({length:n/3},(_,j)=>j).filter(j=>gcd(j,n/3)===1).length)throw Error("count");
}
```

In the actual run, n=9 had four runner-up charts in two unit orbits; n=15 eight in one; n=21 twelve in one; n=27 twelve in two. For n=7 the runner-up is the two flat Paley charts. The transition 3 versus ≥5 here arises from the lowest character kernel, not a claim about the user's Moore graph or prime-count conjectures.

Three archived lenses: [Fejér root-sign synthesis](https://github.com/eliottcassidy2000/math/commit/f988d1bb9ddebad1d704f990060b9df559602df8) distinguishes fixed-coordinate signs from orbit profiles; [Fejér one-flip mutation wall](https://github.com/eliottcassidy2000/each-problem/commit/5e04b8144042f7c42dbf35bd90566ea6e33958be) certifies the unit mutation noninterval by additive energy; [cyclic norm-defect projection](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09) supplies the contrasting kernel-sensitive mode read. This result explicitly does not rank Hamilton paths and does not turn the spectral peak into an unrestricted extremal theorem.
