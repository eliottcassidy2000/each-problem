# Transfer 1888 — S574 exact private-pivot lowering and a full-incidence obstruction

Sources: [actual S574 obligation hypergraph](https://github.com/eliottcassidy2000/math/blob/70e7729f4082c794a282d2169e4a73c8bcee1c48/05-knowledge/hypotheses/HYP-2090-lrc-obligation-hypergraph-private-pivots.md), [source script](https://github.com/eliottcassidy2000/math/blob/70e7729f4082c794a282d2169e4a73c8bcee1c48/04-computation/lrc_obligation_hypergraph_s574.py), and [corrected S573 ledger](https://github.com/eliottcassidy2000/each-problem/commit/8bad5e0dd014422886cd87b5a08503826d6f82cd). Use the corrected incidence: upper-half divisibility labels and unit antipodal shells mod n,C; a speed with zero residue in a shell modulus covers ALL unit-shell obligations there.

## Exact finite CRT private-pivot descent

For a full labelled cover, fix a speed v to replace, and let P_v be precisely the obligations uniquely owned by v. Replacing v with a new distinct speed w leaves a full cover iff w satisfies every P_v (every other obligation retains an unchanged owner). If w satisfies private D_d, then w≡0 mod d. For each private U shell of modulus m∈{n,C}, w≡0,±a mod m. Intersect all private constraints on that modulus to get its allowed residue set; choose one residue in each allowed set and solve the resulting simultaneous congruences by generalized CRT. This is complete even with zero-residue ownership and overlapping moduli. Their period L_v divides lcm(all private obligation moduli); take L_v=1 when P_v is empty. Since the old speed realizes a class, the first k positive representatives of that class (k=n−1) include at least one not used by the other k−1 speeds. The smallest eligible replacement therefore has height≤k L_v and never exceeds the original. Repeated strict lowering terminates by decreasing the sum of speeds. At termination each v≤kL_v using its then-current private bank. In particular every cover descends to one of height at most k·lcm(1,…,n,C). This is an exact finite cover compression, not preservation of primitivity or of maximin clearance.

## Strong obstruction: the ENTIRE named incidence is insufficient to read maximin

For every n≥4, start with AP=(1,…,n−1), whose M=1/n: t=1/n attains it, and n points 0,t,…,(n−1)t on a circle have a circular gap≤1/n, giving some nonzero difference speed≤n−1 with distance≤1/n. Let R=lcm(1,…,n,C) and instead use (1,…,n−2,W), W=n−1+R. This has the same full D/U/N named incidence as AP because W≡n−1 mod every obligation modulus. It remains primitive since speed 1 is kept. Yet at h=2/C the untouched AP core is strictly safe on

I=(h,(1−h)/(n−2)), length 1/[C(n−2)].

Indeed each x t for x=1,…,n−2 lies strictly in (h,1−h). Since gcd(n,C)=1, R≥nC>C(n−2); W's half-integer peak grid has spacing 1/W strictly smaller than |I|. Hence some t=(j+1/2)/W lies inside I where all n−1 speeds clear STRICTLY above 2/C. Thus the same full labelled obligation incidence can occur with both floor-tight and above-second-edge geometries for ALL n. A private-preserving descent from the lifted bank to AP is legal but lowers M; correctness of a proof by descent needs a separate monotonicity/witness-transport theorem, not just incidence preservation. This is a counterexample to an incidence-only read, not to LRC.

Exact checks n4…14:
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function lcm(a,b){return a/gcd(a,b)*b}
function inc(v,n){let C=2*n-1,z=[];
 for(let d=Math.floor((n-1)/2)+1;d<n;d++)z.push(+(v%d===0));
 for(let d of [n,C])for(let a=1;a<=d/2;a++)if(gcd(a,d)==1)z.push(+(v%d===0||v%d===a||v%d===d-a));
 return z.join("")
}
for(let n=4;n<=14;n++){
 let R=Array.from({length:n},(_,i)=>i+1).reduce(lcm,2*n-1),W=n-1+R;
 if(inc(n-1,n)!==inc(W,n))throw Error(n);
 let C=2*n-1,j0=Math.floor(W*2/C-0.5)+1,den=2*W,num=2*j0+1;
 if(num*C<=2*den||num*(n-2)*C>=(C-2)*den)throw Error([n,W,num,den]);
}
```

Archive lenses: [varying restriction kernel](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261) warns that private ownership changes under restriction; [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) motivate exact physical intervals; [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) show why a residue read cannot certify a continuum maximum. Compare the [all-order single replacement proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/08fad4cc1158a0f8e6570f0498136a335e11be1f), which succeeds by preserving actual interval geometry, not merely private obligations.
