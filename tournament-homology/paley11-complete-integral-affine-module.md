# Complete integral affine homology module of Paley11

Let G=<t,m | t^11=m^5=1, m t m^(-1)=t^3> act on the Paley11 tournament by translations and multiplication by 3. In the distinct-vertex path convention, we classify its entire integral homology as a Z[G]-module. This uses the completed [integral Betti theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/3a5386ea7806338b1f1200fc48545c588bbd1f44), [C11 integral classification](https://github.com/eliottcassidy2000/proven-conjectures/commit/0fd37adec09cb1446553f96293c940e257d3c5f1), [Euler's mod11 minimal-chain proof](https://github.com/eliottcassidy2000/each-problem/commit/ef99060b1fbef99cbb0fa31466045ffe9238468a), and [rational affine character](https://github.com/eliottcassidy2000/each-problem/commit/9d7be6a49ea92307f7ea38cc15ac7af1fbf55170).

**Theorem.** H0=Z trivial, H5=Z[C5] inflated, H6 is the following explicit rank-15 integral module (all other H_i=0). Put O=Z[ζ11] and let σ:ζ11↦ζ11³. As a lattice H6=O ⊕ ⊕_(i=0)^4 Z w_i, with

    t x = ζ11 x,  m x = σ(x)                for x ∈ O
    m w_i = w_(i+1 mod5)
    t w_i = w_i + (ζ11−1)/(ζ11^(3^i)−1).

The displayed ratios are cyclotomic units. This presentation has the indicated group relations and determines the integral affine action, not merely its rational trace or C11 restriction. Restricting to C5 gives Z[C5]^3 on H6: the ten basis elements ζ11^1,…,ζ11^10 form two literal five-orbits and the five w_i form a third. In particular characteristic5 Jordan lengths are (5,5,5) on full H6 and (5) on H5.

## 1. The two inflated integral lattices

Let M=H6 and I=(t−1)M=ker N, with N=1+t+…+t^10; equality follows from the known integral C11 classification. Let J=M/I. Both H5 and J are rank-five trivial-translation lattices, rationally regular for C5. Compute their multiplier Jordan form mod5 on translation-coinvariant homology; since 11 is invertible mod5, translation coinvariants are exact. The rank sequence of the nilpotent (m−1) on each is

    5,4,3,2,1,0.

The exact replay is below. Thus each is a single regular C5 block modulo5 and is integrally Z[C5] by the same one-coordinate extension classification as for the C11 result. Here Q(ζ5) has class number one: Minkowski bound (4/π)^2·4!·sqrt(5^3)/4^4 <2 (use the standard cyclotomic integer-ring/discriminant theorem and [Milne's algebraic number theory notes](https://www.jmilne.org/math/CourseNotes/ANT301.pdf)). Nontrivial mod5 gluing rules out the split trivial plus cyclotomic lattice; a cyclotomic unit and a lift adjustment give the regular lattice. This also gives the C5 character of J/11J as the five distinct characters in F11.

## 2. Recover the multiplier on the cyclotomic residue from the minimal mod11 complex

Let R=F11[t]/(t^11−1). Average the uniformizer t−1 against the multiplier's character 3 to replace it with v such that m(v)=3v and v generates the same maximal ideal. As 5 is invertible in F11, any homogeneous basis of a free R-module modulo v can be lifted to a homogeneous R-basis by projection onto the corresponding m-eigenspace, followed by Nakayama. Unit boundary blocks can therefore be canceled equivariantly: split the equivariant mod-v map, lift its source and target bases in the same eigenspaces, and use the invertible differential subblock to contract. What remains is a minimal equivariant complex.

The verified minimal free ranks are 1,1,1,1,1,5,5 in degrees0…6, zero above. H0 is trivial and H1…H4 vanish. The scalar maps in degrees1…4 are (up to invariant units) v,v^10,v,v^10. Thus the successive generating characters of the five rank-one chain modules are

    1, 3, 3, 3², 3².

The rank-five degree5 module splits into one generator e of character 3³ mapping by v to degree4, and four free kernel generators of characters χ_i. Its kernel is v^10 R e ⊕ R^4; since H5 is the regular rank-five C5 module with trivial translation and im d6 has dimension40, necessarily im d6=v R^4 (it contains this subspace because H5 is killed by v). The first line v^10 e has character 3³, so the four χ_i are the remaining four distinct C5 characters.

Equivariantly lift generators of vR^4 to degree6. They have characters 3χ_i, and their images have diagonal map v; these four generators extend to a homogeneous basis of degree6, whose last generator f can be chosen in the kernel by subtracting the four lifted directions (using equivariant projection). There is no degree7 minimal chain module. Thus H6 over R is R f ⊕ four v^10 lines whose characters are 3χ_i, i.e. all characters except 3^4. Since J/11J is regular under C5, f modulo v must have character 3^4. The action on

    I/(t−1)I = (t−1)M/(t−1)^2 M

is therefore multiplication by 3·3^4=1 in F11. This is the crucial extra information, not recoverable from the C11 Jordan lengths alone.

## 3. The semilinear ideal now has a unit trivialization

By the norm23 class-number proof in the previous C11 result, I≅O. The multiplier acts on this rank-one cyclotomic ideal by c σ, with c∈O^× and norm_(E/F)c=1, E=Q(ζ11), F=E^σ=Q(√−11). Hilbert90 writes c=d/σ(d). After scaling by d^(-1), the resulting fractional ideal J0=d^(-1)O is σ-invariant and m acts by σ. At all unramified primes of E/F its exponent is constant over each orbit, so these factors come from a fractional ideal of F. The only ramified place is λ=(1−ζ11) above 11, with relative ramification 5. Thus J0=λ^k A O for 0≤k<5 and fractional ideal A of F. The field F has class number one: its discriminant is −11, its Minkowski bound is (4/π)(2!/2²)sqrt(11)<3, and 2 is inert since x²−x+3 is irreducible mod2. Hence A=(a) for a∈F×. On J0/λJ0, σ acts by 3^k (σ(1−ζ11)/(1−ζ11)≈3 mod λ), which by Section2 must equal 1. Hence k=0. Scaling by invariant a identifies I with O and gives literal m action σ. No unproved integral Hilbert90 assertion was used.

## 4. Glue the regular inflated quotient

For q∈J choose a lift w in M and define c(q)=(t−1)w modλI∈F11. This is a nonzero map, by the previously established nonsplit C11 gluing. It satisfies c(m q)=4 c(q), since (t−1)m=m(t^4−1), and m acts trivially on I/λI. Choose any integral regular generator q0 of J≅Z[C5]; c(q0) is nonzero because its translates span J. We may normalize c(q0)=1 by a Z[C5]-unit. In fact the Bass unit

    U=(1+m)^4−3(1+m+…+m^4)

has augmentation1 and at a primitive fifth root η evaluates to the cyclotomic unit (1+η)^4. Multiplication by U thus has determinant1 on Z[C5], making it a genuine integral unit. At m=4 in F11 it evaluates to 9, an element of order5; together with −1 its powers give every nonzero F11 residue. Replace q0 by the appropriate unit multiple.

Choose a lift w0 of q0 and adjust it by an element of I so (t−1)w0=1 exactly in O. Put w_i=m^i w0. Their quotient classes form a basis of J, and their integral span complements I as an abelian group. Using m^i t^(3^(-i)) m^(−i)=t gives

    (t−1)w_i = σ^i((t^(3^(-i))−1)w0)
             = (ζ11−1)/(ζ11^(3^i)−1).

This yields the asserted lattice. Conversely the formulas satisfy the group relations directly (the ratios telescope for m t m^(-1)=t³). The full affine classification is now explicit.

## Mod5 replay

Use the root basis function from the [unified all-degree integral audit](https://github.com/eliottcassidy2000/each-problem/commit/0ea0b499874f8ecde5df8eb1408b971a5af61eb2). Replace its tail from "let D=[];" by `return {basis:[...basis.values()],free:[...basis.keys()].map(i=>P[i])};` as in Euler's rational character replay. The code below uses actual normalized root chains, computes kernels and images over F5, and reads powers of the multiplier on the quotient. Insertion tracks every kernel relation rather than inferring Jordan type from trace.

```js
const p=5,n=11,mul=3,bank={};for(let d=4;d<=7;d++)bank[d]=audit(d);
function mod(x){return(x%p+p)%p}const inv=[0,1,3,2,4];
function addto(a,k,v){let q=mod((a.get(k)||0)+v);if(q)a.set(k,q);else a.delete(k)}
function diff(d){const t=bank[d-1],idx=new Map(t.free.map((w,i)=>[w.join(","),i]));return bank[d].basis.map(z=>{let c=new Map();for(let[w,s]of z)for(let j=0;j<w.length;j++){let q=w.filter((_,i)=>i!==j),t=q[0],k=idx.get(q.map(x=>(x-t+n)%n).join(","));if(k!==undefined)addto(c,k,j%2?-s:s)}return c})}
function action(d){const t=bank[d],idx=new Map(t.free.map((w,i)=>[w.join(","),i]));return t.basis.map(z=>{let c=new Map();for(let[w,s]of z){let k=idx.get(w.map(x=>x*mul%n).join(","));if(k!==undefined)addto(c,k,s)}return c})}
function insert(P,a,rel){while(a.size){let k=Math.min(...a.keys()),x=a.get(k);if(P.has(k)){let[s,t]=P.get(k);for(let[j,v]of s)addto(a,j,-x*v);if(rel)for(let[j,v]of t)addto(rel,j,-x*v)}else{let y=inv[x];for(let[j,v]of a)a.set(j,v*y%p);if(rel)for(let[j,v]of rel)rel.set(j,v*y%p);P.set(k,[a,rel]);return true}}return false}
function delta(A,v){let a=new Map();for(let[i,c]of v){addto(a,i,-c);for(let[j,z]of A[i])addto(a,j,c*z)}return a}
for(let d of [5,6]){let D=diff(d),U=diff(d+1),B=new Map(),K=[];for(let j=0;j<D.length;j++){let rel=new Map([[j,1]]);if(!insert(B,new Map(D[j]),rel))K.push(rel)}let C=new Map();for(let col of U)insert(C,new Map(col),null);let im=C.size,A=action(d),ranks=[];for(let j=0;j<=5;j++){let P=new Map(C);for(let v of K)insert(P,new Map(v),null);ranks.push(P.size-im);K=K.map(v=>delta(A,v))}
if(String(ranks)!=="5,4,3,2,1,0")throw Error("Jordan type");
console.log({d,chain:D.length,dRank:B.size,im,ranks})}
```

Actual output: d5 chain460, boundary rank150, incoming rank305; d6 chain700, boundary rank305, incoming rank390. Both Jordan rank lists are [5,4,3,2,1,0]. The proof of the full integral module then uses Sections2–4, not a general inference from good-characteristic homology.
