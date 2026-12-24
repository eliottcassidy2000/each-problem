# S6112 — Exact factorization invariants of the two-hole monoid

Source: [two holes and atoms](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_two_holes_atoms_20261123/README.md). **PROVED** arithmetic of S=positive odds except 7,21. This monoid is the conjectured spectrum, not assumed equal to the actual spectrum H. Its 3,7-smooth face IS the actual spectrum on those primes, by the source's certified 3,49,63,343 witnesses and exclusion of 7,21 (ordinal products). Everything below on that face is unconditional for H itself.

## All length sets

For h=7^a3^b ∏ p_i^(c_i), p_i≠3,7, write c=Σ c_i. Use atom types X=49,Y=343,Z=63,T_p=7p, and free primes 3,p. The complete source atom list gives the exact length set
L(h)={ b+c+x+y−z : 2x+3y+z+t=a, 0≤z≤⌊b/2⌋, 0≤t≤c, x,y,z,t∈Z_≥0 }.
Indeed t occurrences of twisted atoms may be assigned to any t among the c prime copies, and the remaining prime factors are forced. For each z,t let R=a−z−t. The possible x+y are exactly integers from ceil(R/3) to floor(R/2), since y=R−2(x+y),x=3(x+y)−R; empty when these bounds cross. This is a small exact union-of-intervals algorithm, independent of the values of the other primes.

## Elasticity exactly 5/2

Put w(h)=a/2+b+c. This additive weight has values 1 on X and free primes, 3/2 on Y and T_p, 5/2 on Z. Consequently for any factorization length l, w/(5/2)≤l≤w. The ratio of largest to smallest factorization length is ≤5/2, attained at Z²=X·3⁴ (two versus five atoms, precisely these two factorizations). Thus the global elasticity is 5/2, already on the actual 3,7 face. The two-hole arithmetic changes more than just the count of exceptional atoms.

## Sharp catenary degree and delta set

Distance between two commutative atom factorizations means the larger of their lengths after deleting their common multiset. A chain with distance ≤d between successive factorizations is a d-chain. The catenary degree is the minimum uniform d. The delta set is the set of positive differences between consecutive achievable lengths of a single h.

We give a normal form using moves of distance at most 5, each changing length by at most 3. Treat Z and T_p as singles (one copy of prime 7), and X,Y as double/triple atoms.

- Replace pairs of singles: T_p*T_q ↔ X*p*q; T_p*Z ↔ X*p*3²; Z² ↔ X*3⁴.
- When a single remains with a double or triple, eliminate it: X*T_p ↔ Y*p, X*Z ↔ Y*3², Y*T_p ↔ X²*p, Y*Z ↔ X²*3².
- Replace Y² ↔ X³ until at most one triple remains.
- For a=1 the only single cannot be eliminated. If b≥2, use T_p*3² ↔ Z*p to choose Z; otherwise select the least prime p of the remaining non-3,7 multiset using T_p*q ↔ T_q*p. These moves preserve the numerical integer.

For a≥2 first eliminate pairs of singles, then any remaining single can be eliminated with an X or Y since a is then odd and at least 3. The last move makes the pure 7 factorization uniquely determined by a (Y once iff a odd, otherwise none); all free primes are then fixed. For a=0 there is nothing to change. For a=1 the specified normal choice is unique. Hence every factorization connects to a common normal form using the displayed bounded-distance moves.

The equality Z²=X·3⁴ has only these two factorizations, distance exactly 5. Thus catenary degree =5. Every neighboring attainable length gap is at most 3: a chain from below to above any gap must cross it, and each move changes length at most 3. Each of 1,2,3 actually appears:
- X³=Y² has lengths {2,3};
- Y*Z=X²*3² has lengths {2,4};
- Z²=X*3⁴ has lengths {2,5}.
All are on the actual 3,7 face, so its catenary degree and delta set are also exactly 5 and {1,2,3}. These are factorization invariants of counts, not a claim that every abstract factorization gives the same strong tournament.

## Exact controls
Enumerated 4,849 nonempty length sets at 0≤a,b≤20,0≤c≤10. Maximum observed elasticity 2.5 at (a,b,c)=(2,4,0), all gaps {1,2,3}. The argument proves unbounded exponents. Replay:
```js
let gaps=new Set(),M=0;
for(let a=0;a<=20;a++)for(let b=0;b<=20;b++)for(let c=0;c<=10;c++){
 let ls=new Set();
 for(let z=0;z<=Math.min(a,b>>1);z++)for(let t=0;t<=Math.min(a-z,c);t++)
 for(let x=0,R=a-z-t;x<=R/2;x++)if((R-2*x)%3===0)ls.add(b+c+x+(R-2*x)/3-z);
 let v=[...ls].sort((x,y)=>x-y);if(v[0])M=Math.max(M,v.at(-1)/v[0]);for(let i=1;i<v.length;i++)gaps.add(v[i]-v[i-1]);
}
console.log(M,[...gaps]);
```

## Connections
* The ternary 7→21→63 ray has a nontrivial atomic replacement 63²=49·3⁴; strict ordinal factorization and ternary address peeling are genuinely different grammars.
* The three composite anchors 49,63,343 produce a minimal repair bank on the 3,7 face; the extremal length gap arises at 63, not the pure seven-power relation.
* Split/inert residue tags do not see this nonunique factorization. A single weighted additive read controls all elasticities, but the joint exponent constraints are needed for exact lengths.
* Parmenides' [repeated connected-block Walsh law](https://github.com/eliottcassidy2000/each-problem/commit/e0cb93baf0b8d5feea965869275082c9ca5a90d7) retains named block multiplicities through repetition. Our normal form similarly retains the actual prime copies rather than only total mass. This is a conceptual bridge, not a transfer of coefficient cancellation.

**Open:** constructing all prime and twisted-prime atoms. Arithmetic of the proposed monoid does not certify all its generators as actual Hamilton counts.
