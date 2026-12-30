# Collatz inverse ternary hierarchy and exact heptagon transport

For positive odd accelerated Collatz, a predecessor of a positive odd target y is

    x=(2^a y−1)/3,

where a≥1 and the numerator is divisible by3. Keep only y,x coprime to3; these are the internal vertices of the odd inverse tree (multiples of3 are terminal for further odd predecessors). This note gives an exact finite inverse-word phase law and an infinite hierarchy of prime clocks. It proves neither bounded ancestor height nor Collatz convergence.

## 1. Literal ternary address

For an odd y coprime to3, let a0=2 if y≡1 mod3, and a0=1 if y≡2. Write a=a0+2k for k≥0, so

    x(k)=(2^{a0}4^k y−1)/3.

For any distinct nonnegative k,l, LTE gives

    v3(x(k)−x(l))=v3(k−l),

since v3(4^{|k−l|}−1)=1+v3(k−l). Thus for every h≥1, k mod3^h ↦ x(k) mod3^h is a bijective compatible ternary address. The first digit has the exact relation

    x(k) ≡ q+k (mod3),       q=(2^{a0}y−1)/3 mod3.

Indeed 4^k≡1+3k mod9 and 2^{a0}y≡1 mod3. The internal children are exactly two of the three first digits; each allowed digit has all 3^{h−1} later lifts. Restricting k to 0,...,3^h−1 gives the same exact residue bijection in a finite bank. Every allowed residue can also be realized with arbitrarily large k; no upper bound on ancestor height is implied.

## 2. Prime clocks that lock arbitrarily many digits

Let m be coprime to6 and d=ord_{m/gcd(m,y)}(4), taking d=1 if the reduced modulus is1. Then x(k)≡x(l) modm iff k≡l modd. This follows by multiplying the difference by3, cancelling the 2-power and gcd(m,y). Fixing x(k) mod3^h therefore fixes k mod3^h; the available modular phases have exact cardinality

    d / 3^{min(h,v3(d))}.

The compatible phase sets are disjoint when the first min(h,v3(d)) digits differ, and identical otherwise. This is a shared information register, not an independent product of the ternary and modular clocks.

There exists such a prime locking exactly h digits for every h≥1: consider

    Phi_{3^h}(4)=4^{2·3^{h−1}}+4^{3^{h−1}}+1.

Its 3-valuation is exactly1 by LTE applied to (4^{3^h}−1)/(4^{3^{h−1}}−1). The integer is >3. Every prime divisor q_h≠3 satisfies ord_{q_h}(4)=3^h: writing t=4^{3^{h−1}}, one has t²+t+1=0 in F_q, and t≠1 since q≠3. Hence t has order3, and 4 has order exactly3^h. These primes for different h are distinct. The first two rungs are q_1=7 and q_2=19 or73, since Phi_3(4)=21 and Phi_9(4)=4161=3·19·73.

For q_h not dividing y, the prime phase set has exactly 3^h members before pruning; on internal children it has exactly 2·3^{h−1}. The map from child residues mod3^h to these phases is injective and completely determined by the literal ternary address. Combining several such primes does not add independent information past the deepest locked digit (with the obvious constant-phase degeneracy if a prime divides y). This gives an exact obstruction to treating the prime-phase rails and the ternary inverse tree as independent.

## 3. The seven-clock becomes a precise finite Markov chain

At m=7, ord_7(4)=3. Since 2 is a square mod7, the three unpruned child phases are:

- 0 -> {2}, with all three first digits giving phase2;
- Q={1,2,4} -> {0,1,5}, one phase per first digit;
- N={3,5,6} -> {3,4,6}, one phase per first digit.

This follows by evaluating (u−1)/3 mod7 on u in the square and nonsquare cosets, respectively.

Use the concrete finite inverse choice: at each step take k uniformly from the six members of {0,...,8} yielding an internal child (odd and coprime3). Every step then has exactly six equally weighted outgoing choices, with a=a0+2k≤18. The first step from a fixed root has phase2 if y≡0 mod7, or one of the two-element subsets of its three unpruned phases, each equally likely.

From the second step onward the phase process has the homogeneous transition matrix P given by the three unpruned rows above, uniformly weighted (the 0 row is deterministic). This is an exact finite result, not a limiting independence assumption. To prove it, condition on the entire history of seven-phases and on the current residue mod3. The preceding choice of k mod3 determined these marks; its three equally likely lifts mod9 exhaust the three possible current residues mod9 with that mod3. Consequently q=(2^{a0}y−1)/3 mod3 is uniform. The next selected child mod3 is uniformly 1 or2, and k mod3 is its difference with this uniform q, so k mod3 is uniform and independent of the chosen child residue. The modular phase therefore has exactly the indicated row law. The fresh three lifts make the next residue mod9 uniform among the lifts of its mod3, restoring the argument inductively. In particular at all depths ≥2 the current residue mod9 is uniform on its six unit residues independently of the seven-phase history.

The seven-state chain has uniform stationary measure (each column sums to1). It has rank3; on the three-class quotient 0,Q,N its matrix is

    [ 0    1    0 ]
    [1/3  1/3  1/3]
    [ 0   1/3  2/3].

Its characteristic polynomial is (lambda−1)(9lambda²−2)/9. Thus the full seven-state matrix has eigenvalues 1,±sqrt(2)/3 and four zeros; rank3 and invertibility on its three-dimensional image show that the zero eigenspace is semisimple. If J is the uniform matrix, then

    P^{t+2}−J=(2/9)(P^t−J)       (t≥1).

For the actual inverse sampler, this gives the *exact* two-step contraction of total variation distance to uniform by 2/9 at every depth ≥2, including the sign-alternating eigenmode.

## 4. Exact four-step joint coverage, sharp

The unpruned seven-step graph above has P³ strictly positive: a direct set union of the three rows suffices. Thus for every fixed root the fourth inverse step has positive probability of every phase, and by the preceding independence of the final residue mod9 this means every one of the forty-two joint unit residues mod63 occurs after exactly four inverse edges, with every exponent at most18.

Three steps do not suffice uniformly. If the first surviving pair is {0,5}, the next support is {2,3,4,6}, whose next image is {0,1,3,4,5,6}, missing2. If the first pair is {3,6}, its next support is {3,4,6}, with the same missing2 after one more step. These are the only failing first pairs. A root with y≡23 mod63, for example, has first pair {0,5}; to have a positive odd target take y=23 itself. The first pair depends solely on y mod63. Of the 42 unit residue classes mod63 (each has a positive odd representative), exactly twelve miss phase2 at depth3: 23,29,31,43,46,47,53,55,58,59,61,62. All other roots have full coverage at depth3, and no other phase is missing at depth3.

Independent exact BigInt enumeration of all 6^4 words at each root representative verifies these counts. For even representatives y add63 to use an odd positive root; the residue coverage is unchanged by the proven address law. The following replay uses only odd positive roots.

    for(let r=1;r<=63;r++) if(r%3) {
      let y=BigInt(r%2?r:r+63), bank=[y];
      let misses=[];
      for(let depth=1;depth<=4;depth++){
        let next=[];
        for(let z of bank){
          let a0=z%3n===1n?2:1;
          for(let k=0;k<9;k++){
            let x=((1n<<BigInt(a0+2*k))*z-1n)/3n;
            if(x%3n) next.push(x);
          }
        }
        if(next.length!==6**depth) throw Error("branch");
        bank=next;
        misses.push(42-new Set(bank.map(t=>Number(t%63n))).size);
      }
      if(misses[3]!==0) throw Error("depth4");
      if(misses[2]) print(r,misses[2]); // twelve rows, each missing six joint residues
    }

Here "unit mod63" in the residue count means coprime to3; multiples of7 are included as physical seven-phases.

## Scope

This supplies a nested exact ternary-address/prime-clock geometry, an infinite family of shared-register constraints, and a finite heptagon mixing model with a sharp four-step boundary. The Markov law is for a deliberately uniform finite sampler of inverse exponent choices, not the empirical law of forward Collatz trajectories. Full residue coverage is not coverage of actual integers at bounded height, and the contraction in a projected heptagon does not provide a forward first-descent certificate. A proof of Collatz would need the missing height/control mechanism.
