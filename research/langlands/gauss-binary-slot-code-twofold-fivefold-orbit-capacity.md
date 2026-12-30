# Faithful binary slot codes with commuting twofold and fivefold symmetry

Source reading: [constantterm/gln Challenge.lean 6063–6245](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L6063-L6245), sections 106–109. These define unitary Hecke characters, conjugation of isobaric multisets, the multiplicity inner product, twist orbit sums, restriction of Hecke characters along idele inclusion, and a Jacquet-module exponent bound. Completion homomorphism/idele inclusion continuity and character-cusp premises include sorry. No global theorem follows from these definitions.

Additionally read the whole [Balancing/Control.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/AbcConjecture/Foundations/DiagonalArgument/Diagonalization/Balancing/Control.lean). Its actual named code interface separates none, name and signed tag, using optionNameCode/tagCode/slotKey_inj. Tag occurrence compaction and src_layer/cell_layer recover named source and cell on valid inputs. The final control bound s+N*q^100 has explicit cardinality, good-input, and volume assumptions. The following is an independently proved finite binary code model adding an equivariance restriction to the slot alphabet. It is NOT a claim that their control theorem requires the additional symmetry, nor a proof of ABC or generalized Ramanujan.

## Exact orbit capacity theorem

Let a finite slot alphabet consist of an empty symbol fixed by the group, plus n1 fixed nonempty symbols, n2 named two-orbits, n5 named five-orbits and n10 named ten-orbits. The action is C2 x C5=C10; each orbit has the usual transitive action. Ask for an injective equivariant code into F2^m with empty code zero, where the two generators act by commuting linear operators of orders dividing 2 and 5.

Every such ambient representation has
    m=a+4b,
    0<=r<=floor(a/2), 0<=s<=floor(b/2),
for integers a,b>=0. Set A=2^a, F=2^(a-r), B=16^b, G=16^(b-s). Its nonempty orbit capacities are exactly
    (F-1, (A-F)/2, F*(G-1)/5,
     [A*(B-1)-F*(G-1)]/10).
There is an equivariant injection iff some admissible (a,b,r,s) bounds the demand vector componentwise. Thus minimizing a+4b yields an exact, bounded integer optimization for the minimum code width. For labeled orbit demands the number of codes into a fixed labeled representation is the product over d=1,2,5,10 of (capacity_d)_(n_d) * d^n_d (falling factorial), reserving zero.

If a globally invariant linear presence bit is also required, with value 1 on every nonempty symbol, take a>=1 and replace A by 2^(a-1). The possible F values are:
    F=2^(a-r-1) when a>2r,
    F=0 when r>0.
Use exactly the same capacity formula except the first entry is F, not F-1. These possibilities exhaust all invariant presence bits. The criterion is therefore exact for the marked version too.

## Why

The order-five operator is semisimple in characteristic two. The cyclotomic polynomial Phi_5=X^4+X^3+X^2+X+1 is irreducible over F2 because ord_5(2)=4. Hence its fixed space is F2^a and its complementary module is F16^b, on which a primitive fifth root acts. The commuting twofold operator preserves these two summands and is F16-linear on the second. It is I+N with N^2=0; its ranks on the summands are r and s in the indicated ranges. Conversely all possible ranks are realized by size-two nilpotent blocks and trivial blocks. The fixed points of the twofold operator on the two summands number F and G. A vector fixed by the fivefold operator has second component zero, so exactly F elements are fixed by both. The size-two orbits are the A-F remaining vectors in that first summand divided by 2; size-five orbits are F(G-1) vectors fixed by the twofold but not the fivefold divided by 5; all remaining vectors have trivial stabilizer and orbit size ten. This gives the formula. Any injection is feasible exactly when there are sufficient ambient orbits of each type; assign each label orbit independently, with d phase choices into its target orbit.

An invariant linear presence bit kills the nontrivial fivefold summand, and on the first it annihilates im N. Its value-one affine hyperplane has A=2^(a-1) sites. Its intersection with ker N has size 2^(a-r-1) if the functional is nonzero there; this is possible iff dim ker N>dim im N, namely a>2r. Otherwise the intersection is empty; a nonzero invariant functional annihilating ker N exists iff r>0. Then zero is outside the hyperplane, so no subtraction of one is needed.

## Sharp examples and the three-to-five split

Demand (n1,n2,n5,n10) = (1,2,0,0) corresponds to one self-dual label and two pairs, plus the distinguished empty. The minimum is 3 bits, or 4 with presence. Demand (1,1,1,1), a literal one/two/five/ten register, needs 6 bits, or 7 with presence. The first fivefold nontrivial block costs four binary dimensions, not one. For both five- and two-orbit demands 6 suffices using a=2,b=1,r=1,s=0, with capacities (1,1,6,3). With presence a=3,b=1,r=1 gives (2,1,6,3). No width <=5 (respectively <=6) can supply all demands: b>=1, and a>=2 (respectively a>=3) to have both a fixed label and a two-orbit on the invariant first summand. Seven two-orbits alone cost five bits, even though the alphabet of fifteen symbols fits into four bits without equivariance: a four-dimensional binary involution has at most (16-4)/2=6 two-orbits. The 64 fixed labels plus 64 two-orbits example costs exactly 8 bits, or 9 with presence.

These are capacities of the **named equivariant** encoding, not unlabeled tournament enumerations. In the fivefold-only situation b independent F16 blocks give (16^b-1)/5 nontrivial orbits; a mixed involution distributes these into five- and ten-orbits instead of merely halving. It is an algebraic constraint on a proposed symmetric compression.

## Integer replay

Independently verified counts of the actual commuting linear permutations for a=0..5,b=0..2, all ranks, and both possible presence types: 108 cases, 158652 sites. 
```js
let mul=(a,b)=>{let z=0;while(b){if(b&1)z^=a;b>>=1;a<<=1;if(a&16)a^=19}return z};
let checks=0,sites=0;
for(let a=0;a<=5;a++)for(let b=0;b<=2;b++)for(let r=0;r<=a/2;r++)for(let s=0;s<=b/2;s++){
 let m=a+4*b;
 let T=x=>{let y=x;for(let i=0;i<r;i++)if(x>>(i+r)&1)y^=1<<i;
  for(let i=0;i<s;i++)y^=((x>>(a+4*(s+i)))&15)<<(a+4*i);return y};
 let G=x=>{let y=x&((1<<a)-1);for(let i=0;i<b;i++)y|=mul(8,(x>>(a+4*i))&15)<<(a+4*i);return y};
 let modes=[[-1,2**a,2**(a-r)]];
 if(a>2*r)modes.push([2*r,2**(a-1),2**(a-r-1)]);if(r)modes.push([r,2**(a-1),0]);
 for(let [bit,A,F] of modes){
  let C=[0,0,0,0];for(let x=0;x<1<<m;x++){if(bit>=0&&!(x>>bit&1))continue;if(bit<0&&x===0)continue;
   let f=T(x)===x,g=G(x)===x;C[(f?0:1)+(g?0:2)]++;sites++}
  let ex=[F-(bit<0?1:0),A-F,F*(16**(b-s)-1),A*(16**b-1)-F*(16**(b-s)-1)];
  if(String(ex)!==String(C))throw Error("orbit inventory");checks++;
 }
}
console.log(checks,sites);
```

## Archive connections

* [Rank-six probe Jordan involution](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/hadamard-rank-six-probes-no-fixed-free-jordan-involution.md) shows that a fixed-space rank test is stronger than raw parity. Here every permissible Jordan rank gives a precise capacity.
* [HYP-3814 five faces of the fold](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/hypotheses/HYP-3814-the-involution-atlas-five-faces-of-the-fold.md) suggests retaining both fixed and paired symbols, not just total cardinality.
* [THM-2987 marked GL2 orbit rank](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2987-binary-clock-ledger-gl2-orbit-rank-and-first-v4-corner.md) separates a physical marked line from the symmetry of its enlarged carrier. Here the global presence read does exactly that.
* The peer's [half/quarter fold](https://github.com/eliottcassidy2000/each-problem/commit/21d8ac2b79365d9312b0f38e94e780e538550837) is a different Klein action on a tournament quotient; its fixed-class analysis motivates retaining orbit sizes, not equating the actions.

Next question: require affine or low-degree coordinate reconstruction of the original separate slotKey fields, rather than arbitrary set decoding. The injection theorem is a lower bound and exact capacity for set coding only.
