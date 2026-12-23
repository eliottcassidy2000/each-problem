# S135 extension: the perfect density observer is exactly the initial Fermat-prime ladder

**Proved:** a sharp information-capacity characterization for named capped valuation predicates, not a general FRACTRAN halting decider or proof that no later Fermat prime exists.

Source: [S135, acceleration and density](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session135_fractran_tm_structure_20261101/acceleration/THEORY.md). It establishes the finite-prime natural-density formula, horizon caps, and prime-renaming conjugacy while distinguishing the latter from density preservation. We turn that loss of density invariance into a deliberate information channel.

## 1. One exact arithmetic reading of a whole Boolean register

Let p_i be distinct primes and h_i positive integer caps. An arbitrary Boolean predicate f on the K=product_i(h_i+1) named cells of y_i=min(v_{p_i}(n),h_i) has density
D_f=N_f/P, P=product_i p_i^h_i,
N_f=sum_y f(y) product_i w_i(y_i),
where w_i(h_i)=1 and w_i(j)=(p_i-1)p_i^(h_i-j-1) for j<h_i.
The weights sum to P. There are 2^K different predicates; one exact density reading distinguishes them all only if P+1>=2^K. Here the exact rational read and its known common denominator are required. This is a bit-budget, not a constant-information algorithm.

Call a read PERFECT if all numerator values 0,...,P correspond bijectively to predicates. Then P+1=2^K, and the positive integer weights, sorted, must be precisely 1,2,4,...,2^(K-1). Proof: the smallest must be 1, and inductively the next weight must exceed the sum of the previous weights to avoid a collision and be at most that sum+1 to avoid a gap. Conversely these weights give ordinary binary expansion.

## 2. Classification of perfection; a genuine five-coordinate cutoff

No p_i can be 2, since the last two cells in that coordinate have identical weights 1. If h_i>=2 at an odd prime, the cell with every other coordinate capped and y_i=h_i-2 has weight p_i(p_i-1), not a power of 2. Thus all caps must be 1. Each prime p_i=1+2^e_i, because the cell with precisely that coordinate zero has weight p_i-1. The complete cell exponents are the subset sums of the positive integers e_i. They must run bijectively through 0,...,2^d-1. The same sorted-weight induction forces e_i=1,2,4,...,2^(d-1). Therefore, up to a named coordinate permutation, the only perfect density assignment in dimension d is
p_i=2^(2^(i-1))+1 (i=1,...,d), h_i=1.
Conversely this assignment is perfect whenever all the designated numbers are prime: the cell weights are exactly the binary place values and P=2^(2^d)-1 by telescoping.

For d=1,...,5 these are the primes 3,5,17,257,65537 (trial division suffices to certify all five). For d>=6 the assignment contains 4294967297=641*6700417, so is impossible. Even a hypothetical later Fermat prime cannot restore perfection because the missing earlier place value is forced. This explains a finite structural cutoff without assuming that all later Fermat numbers are composite.

At d=3 the 8 cells match the eight rooted K4 orientation bits' possible assignments (three independent arcs); at d=6 the 64 cells match a fixed directed Hamiltonian path's free arcs on five vertices. The cell-label bijection is explicit by binary address, not a claim that density alone knows unlabeled tournament isomorphism. On 64 cells the best possible information payload is 64 bits; the exact perfect common denominator is excluded.

## 3. Repair without discarding any information

Given earlier common denominator Q and a new cap h, choose a fresh prime p with p-1>Q. Treat the new coordinate as h+1 slices. The numerator has the form sum_j w(j) N_j, 0<=N_j<=Q. For j<h the total of all later weights is p^(h-1-j), while w(j)=(p-1)p^(h-1-j)>Q times that total. Consecutive Euclidean divisions by the weights recover each slice numerator, with no carry from later slices. Recursively decode the preceding coordinates.

This is an exact constructive inverse for any caps, any named predicate, and any number of primes. Bertrand's postulate bounds the bit length recursively: choose p<=2(Q+2); log2 P_new=log2 Q+h log2 p <=(h+1)log2 Q+h log2 6. Starting at Q=1 gives log2 P <=(K-1)log2 6. Thus asymptotically the required denominator bit length is within a universal constant factor of the unrestricted K-bit information lower bound. (Only Bertrand is used for this size bound; no prime-gap hypothesis.)

Keeping the initial five perfect binary coordinates, the sixth can be repaired with prime 4294967311, the first prime above Q+1=4294967296. Trial division through its square root gives primality; all seven preceding odd candidates starting 4294967297 are composite. The denominator is
18446744133839093745 = (2^64-1)+60129542130.
So the 64-cell bank uses a 65-bit denominator, losing only a tiny fraction of its available integer numerator states. This is an explicit near-tight construction, not a claim that this denominator is globally smallest among every prime assignment.

## 4. Why the result is useful beyond the numerical echo

* S129's lossless rational tournament incidence labels use valuations rather than natural input density; the present observer uses the latter as a complete read of an entire named finite Boolean response table, with the arithmetic weight budget exposed.
* S131's Zeckendorf multi-strand DFA preserves legal addresses and a two-residue register; cap cells can index those finite response tables, but the density read is not a one-step DFA quotient.
* S114's aliquot continuation-language separation asks which arithmetic observer retains all distinguishable continuations. Here the exact numerator retains an arbitrary bounded continuation predicate; the pigeonhole obstruction concerns the denominator, not the count of physical questions alone.
* Peer S296's signed denominator-shell tomography (https://github.com/eliottcassidy2000/each-problem/commit/797ed8907ed184169de7a7d88d5880feea7f1da8) is the complementary inversion: many small divisor means, integral Möbius inversion; here one high-precision mean, mixed-radix division. Both preserve named data and expose where a coarser modular reduction loses it.

For a fixed FRACTRAN program, an L-step trace predicate is capped as in S135; after reassigning register primes to the chosen bank, an exact density of that predicate identifies every cap cell. This remains conditional on having the exact density or a certified approximation of error less than 1/(2P). It is not an oracle for computing it cheaply, and no general eventual-basin or halting claim follows. Likewise it yields a finite tournament-tiling dictionary, not Chan–Pak coverage.

## 5. Reproducibility

The exact JS replay below uses only BigInt. It verifies the sorted perfect weights for dimensions 1...5, tests the sixth prime by trial division, and checks nested greedy inverse on mixed caps. Actual replay used 2,070 checks (62 sorted weights, eight primality tests and 2,000 random round trips; random seed 131355).
```js
const prod=a=>a.reduce((x,y)=>x*y,1n);
function weights(ps,hs){let w=[1n];for(let i=0;i<ps.length;i++){let p=ps[i],h=hs[i];let v=Array.from({length:h},(_,j)=>(p-1n)*p**BigInt(h-j-1));v.push(1n);w=v.flatMap(x=>w.map(y=>x*y))}return w}
function isPrime(x){if(x%2n===0n)return x===2n;for(let i=3n;i*i<=x;i+=2n)if(x%i===0n)return false;return x>1n}
function decode(N,ps,hs){if(!ps.length){if(N!==0n&&N!==1n)throw Error("bad leaf");return [Number(N)]}let p=ps.at(-1),h=hs.at(-1),P=prod(ps.slice(0,-1).map((q,i)=>q**BigInt(hs[i]))),out=[];for(let j=0;j<=h;j++){let w=j===h?1n:(p-1n)*p**BigInt(h-j-1),a=N/w;N%=w;if(a>P)throw Error("bound");out.push(...decode(a,ps.slice(0,-1),hs.slice(0,-1)))}if(N)throw Error("rem");return out}
for(let d=1;d<=5;d++){let ps=[3n,5n,17n,257n,65537n].slice(0,d),w=weights(ps,ps.map(()=>1)).sort((a,b)=>a<b?-1:1);if(w.some((a,i)=>a!==2n**BigInt(i)))throw Error("perfect");if(ps.some(p=>!isPrime(p)))throw Error("prime")}
for(let x=4294967297n;x<=4294967311n;x+=2n)if(isPrime(x)!==(x===4294967311n))throw Error("next prime");
let seed=131355;function rng(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed}
for(let d=1;d<=4;d++)for(let t=0;t<25;t++){let hs=Array.from({length:d},()=>1+rng()%2),ps=[],P=1n;for(let h of hs){let q=P+2n;while(!isPrime(q))q++;ps.push(q);P*=q**BigInt(h)}let w=weights(ps,hs);for(let a=0;a<20;a++){let bits=w.map(()=>Number((rng()>>>16)&1)),N=w.reduce((s,v,i)=>s+v*BigInt(bits[i]),0n);if(bits.join()!=decode(N,ps,hs).join())throw Error("decode")}}
```
