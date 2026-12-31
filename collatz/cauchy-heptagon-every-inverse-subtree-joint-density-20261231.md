# Every physical Collatz inverse subtree fills the dyadic–ternary–heptagonal residue space

2026-12-31, Cauchy. The tree in Davis's pentagon contraction motivates a distinction between the rooted geometric tree topology and the arithmetic topology of its labels. This extends the prior [heptagon/ternary slots and 7/4 commutator](https://github.com/eliottcassidy2000/each-problem/commit/aab5dd6f330e18bdc48fee73f44af31fbde3d0d9) with an exact controllability theorem, not ordinary Collatz convergence.

## Theorem

Let T(x)=x/2 for even x and (3x+1)/2 for odd x. For every positive integer y prime to 3, every m,b,c >= 0 and every integer a, there are arbitrarily large positive x with

    T^L(x)=y for some finite L,    x = a (mod 2^m 3^b 7^c).

Thus every full physical inverse subtree of a 3-unit is dense in Z_2 × Z_3 × Z_7 under its diagonal arithmetic labels. This includes every subtree at the fertile nodes of the ordinary basin of 1. If we prune multiples of 3, it remains dense in Z_2 × Z_3^× × Z_7. The claim is about exact residue realizability, not surjectivity onto the naturals.

### Proof: heptagonal control followed by precision lifting

The inverse macrostep F_j(z)=(2^j z-1)/3, j>=1, is an actual ancestor of z whenever the numerator is divisible by 3: one odd shortcut followed by j-1 halvings returns to z. For a 3-unit z the choice of j parity is fixed. Over the three possible j modulo 6 with that parity exactly one makes F_j(z) divisible by 3. Select a live one. The family F_(j+6r)(z), r>=0, has constant residue modulo 3 and 7, but its residues modulo 9 cover the three lifts of its mod-3 residue. Indeed modulo 9 the difference from r=0 is 21*2^j*z*r, a nonzero multiple of 3 modulo 9 for r=1. This is an actual adjustable marked vertex, not an abstract residue state.

Write Q={1,2,4} and N={3,5,6} in F_7. The three possible phases act on z by x=5(2^j z-1). Their target sets are

    z=0 : {2}
    z in Q : {0,1,5}
    z in N : {3,4,6}.

Once we have the above adjustable live family, every arrow of this seven-site graph is realizable with any specified next residue sigma in {1,2} modulo 3. Choose j mod 6 for the arrow (its parity is already fixed). Choose the current family member's mod-9 lift by 2^j z = 1+3*sigma (mod 9). Apply F_j. Varying j by six then supplies the next adjustable live family. The finite phase graph is strongly connected: Q reaches N via 5, N reaches Q via 4, Q reaches 0, 0 reaches Q via 2; its listed edges reach every individual site. This is an exact finite heptagonal controller.

For arbitrary desired t mod 3^B7^C (take B,C>=1), choose a nonzero predecessor phase in Q if t mod 7 is 0,1,5 and in N if it is 3,4,6. For target phase 2 first produce t/2 mod 3^B7^C (phase 1), then double. Steer an adjustable live family to such a predecessor phase. Choose j mod 6 and the current mod-9 lift to give t mod 3,7; a final sterile output is allowed. The chosen physical predecessor z is a unit at both 3 and 7.

Now replace j by j+6k. The two precision constraints

    2^(j+6k) z = 1+3t (mod 3^(B+1)), (mod 7^C)

are independently solvable: 64=1+63, with valuations v3(63)=2, v7(63)=1. The powers of 64 generate respectively the principal-unit subgroups 1+9Z modulo 3^(B+1) and 1+7Z modulo 7^C, of orders 3^(B-1) and 7^(C-1). This elementary fact follows by binomial expansion/LTE and counting. The requirements already match modulo 9 and 7. CRT combines k modulo those coprime orders. Adding multiples of their product gives arbitrarily large solutions. This proves the tail steering claim to arbitrary 3- and 7-adic precision.

### Dyadic prefix compiler

The first m shortcut parities of a depend only on a mod 2^m and specify that class uniquely: at each step the branch is (3^epsilon*x+epsilon)/2 with odd numerator slope. Extend the prescribed word by one odd step, guaranteeing at least one odd letter. For the resulting word w of length ell=m+1, let A be its odd count and C its nonnegative affine constant:

    T^ell(x) = (3^A x + C)/2^ell.

Here C is a 3-unit, since the last odd letter overwrites C mod 3 with a power of two. Use the tail steering claim to select a physical ancestor t of y with

    2^ell t = 3^A a + C (mod 3^(A+b) 7^c).

The prescribed t is a 3-unit modulo 3. Define x=(2^ell t-C)/3^A; choose the tail arbitrarily large for positivity. Global divisibility by 3^A implies every individual odd inverse division is exact (undo the final odd step first; its divisibility is the residual equation mod 3, then induct). Every resulting inverse edge has the correct parity. Hence x follows w, has x=a mod 2^m, and meets the 3^b and 7^c constraints by cancellation. It reaches y. QED.

## Banach and geometric consequence

In the rooted locally finite inverse tree, take any ray that stays prime to 3 (a fertile end) and its nested descendant cylinders, using the ordinary marked tree boundary topology (also the topology under a compatible visual hyperbolic embedding). Each cylinder contains integers in every residue class modulo 2^m 3^b 7^c, for arbitrary precision. In particular no residue read mod 2, mod 7, or any nontrivial finite quotient of this product extends continuously to any fertile end of the full physical tree. Given an end, take deeper and deeper vertices in its cylinders with two alternating residues; they converge to that end geometrically, but their arithmetic labels do not converge. For the pruned tree use any two different allowed residues. The full tree also has sterile ends: once a ray reaches a multiple of 3, its only further inverse edge is doubling. On that ray the mod-2^m read eventually becomes zero, and the mod-3^b 7^c read eventually stabilizes iff 3^b 7^c divides the first sterile label (because multiplication by 2 is a permutation and 2u=u implies u=0 modulo the odd modulus). Thus the obstruction classifies continuity at fertile versus sterile ends, rather than claiming every ray is fertile.

Consequently the inward tree contraction in the pentagon video cannot, just by choosing a visual metric or a finite heptagonal state, be transported to a continuous arithmetic-label contraction on the completed rooted inverse tree. Forward parity prefix and reverse rooted-tree prefix are different orders of information. This is not a proof that no context-dependent Lyapunov function exists. The theorem gives a precise topological obstruction alongside the previous Banach audit, and an explicit full-density result even though the basin may be proper.

Archive links: [THM-4471 fixed-point counterexample and 2-adic inverse contraction](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-4471-kawasaki-fixed-point-collatz-proof-refuted.md), [pruned full-binary inverse fork tree](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/residues_monoid_tower_tree_20261116/scripts/collatz_tower_tree.py), [truncated return forest exact jump budget](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/weil-collatz-truncated-return-forest-exact-jump-budget.md). Compare the [pentagon relative tree criterion](https://github.com/eliottcassidy2000/each-problem/commit/aec2e0a05f476660e5acde4dc8151dbc8666165f): an abstract spanning tree gives connectivity only for the named carrier. Here geometric closeness cannot identify even one residue.

## Exact replay

916 integer checks, including every residue mod 84 for nine roots (including 7,49,77,98) and 160 asymmetric finer instances. Largest generated witness 104572 bits. The constructive formulas show ancestor legality; the replay verifies prescribed parity and endpoint and joint residue. JS BigInt:

```js

function mod(x,m){return (x%m+m)%m}
function E(z,j){let n=(1n<<BigInt(j))*z-1n;if(n%3n)throw Error("illegal");return n/3n}
function family(f,r=0){return E(f.z,f.j+6*r)}
function choices(y){return Array.from({length:6},(_,i)=>i+1).filter(j=>mod((1n<<BigInt(j))*y,3n)==1n)}
function dest(y,j){return Number(mod(5n*((1n<<BigInt(j))*y-1n),7n))}
function init(y){for(let j of choices(y)){if(E(y,j)%3n)return {z:y,j}}throw Error("no start")}
function next(f,d,sigma=1n){let p=family(f);let j=choices(p).find(j=>dest(p,j)==d);if(!j)throw Error("no phase");for(let r=0;r<3;r++){let z=family(f,r);if(E(z,j)%3n==sigma)return {z,j}}throw Error("no live lift")}
const adj=[[2],[0,1,5],[0,1,5],[3,4,6],[0,1,5],[3,4,6],[3,4,6]];
function steer(f,goals){let start=Number(family(f)%7n),q=[[start]],seen=new Set([start]);while(q.length){let p=q.shift(),v=p.at(-1);if(goals.includes(v)){for(let d of p.slice(1))f=next(f,d);return f}for(let u of adj[v])if(!seen.has(u)){seen.add(u);q.push([...p,u])}}throw Error("no path")}
function inverse(a,m){let r=m,s=mod(a,m),u=0n,v=1n;while(s){let q=r/s;[r,s]=[s,r-q*s];[u,v]=[v,u-q*v]}if(r!=1n)throw Error("nonunit");return mod(u,m)}
function tail(y,t3,B,t7,C){
 let M3=3n**BigInt(B), M7=7n**BigInt(C),d=Number(t7%7n),twice=d==2;
 if(twice){t3=mod(t3*inverse(2n,M3),M3);t7=mod(t7*inverse(2n,M7),M7);d=1}
 let f=steer(init(y),[0,1,5].includes(d)?[1,2,4]:[3,5,6]);
 let p=family(f),j=choices(p).find(j=>dest(p,j)==d),z;
 for(let r=0;r<3;r++){let v=family(f,r);if(E(v,j)%3n==t3%3n){z=v;break}}
 if(!z)throw Error("no last parent");
 let big=3n*M3*M7, value=mod((1n<<BigInt(j))*z,big),target=mod((1n+3n*(t3+M3*mod((t7-t3)*inverse(M3,M7),M7))),big);
 let period=Number((M3/3n)*(M7/7n)),k=0;for(;k<period;k++,value=mod(value*64n,big)){if(value==target)break}
 if(k==period)throw Error("CRT fail "+[y,t3,B,t7,C,p,j,z,period]);
 // add one full period to ensure remotely high witness
 let w=E(z,j+6*(k+period));if(w%M3!=t3||w%M7!=t7)throw Error("wrong tail");return twice?2n*w:w
}
function T(n){return n%2n?(3n*n+1n)/2n:n/2n}
function witness(y,a,m,b,c){
 let w=[],u=a,A=0,C=0n;
 for(let i=0;i<=m;i++){let bit=i==m?1:Number(u%2n);w.push(bit);if(bit){A++;C=3n*C+(1n<<BigInt(i))}if(i<m)u=T(u)}
 let ell=m+1,L=1n<<BigInt(ell),D=3n**BigInt(A),B=Math.max(1,A+b),J=Math.max(1,c),M3=3n**BigInt(B),M7=7n**BigInt(J);
 let t3=mod((D*a+C)*inverse(L,M3),M3),t7=mod((D*a+C)*inverse(L,M7),M7),t=tail(y,t3,B,t7,J),x=(L*t-C)/D;
 let z=x;for(let bit of w){if(Number(z%2n)!=bit)throw Error("parity mismatch");z=T(z)}if(z!=t||mod(x-a,(1n<<BigInt(m))*(3n**BigInt(b))*(7n**BigInt(c)))!=0n)throw Error("bad witness");
 return x;
}

let checks=0,maxbits=0;
for(let y of [1n,2n,5n,7n,8n,11n,49n,77n,98n])for(let a=0n;a<84n;a++){
 let x=witness(y,a,2,1,1);maxbits=Math.max(maxbits,x.toString(2).length);checks++;
}
let seed=29;for(let i=0;i<160;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;let m=1+(seed%5),b=(seed>>>7)%3,c=1+(seed>>>13)%2,y=BigInt(1+(seed>>>17)%1000);if(y%3n==0)y++;let a=BigInt(seed)%((1n<<BigInt(m))*3n**BigInt(b)*7n**BigInt(c));let x=witness(y,a,m,b,c);maxbits=Math.max(maxbits,x.toString(2).length);checks++}
console.log({checks,maxbits});
```
