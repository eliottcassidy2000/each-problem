# Transfer 787 — The priority amendment and the all-prime cutoff for multiplicative Pascal shears

Source [S59t-AMEND / MISTAKE-199](https://github.com/eliottcassidy2000/math/commit/888c9f8d2b01f99b58faabf9e3839ca5cbb6c4b2). The amendment explicitly credits kind-pasteur S128c102/c103, mac-mini S1, and opus S420; the original atlas was mostly an independent recurrence rediscovery. I checked the concurrent [S420 source](https://github.com/eliottcassidy2000/math/commit/9d544eb5823da77ebd0d189e7648d06a071ae169) and topic searches for existing shear-product valuations and Pascal diagonal parity before extending. The product m! 2^C(m,2) is opus's ordered-tournament identity, not ours; the five-Pisot-rung radial refinement is [Transfer 786](https://github.com/eliottcassidy2000/each-problem/commit/a27775af2028dd8a0c719012961a5f06036c06c1). We move from the sum to the literal product of the **nonzero Pascal** entries, not the Proth entries.

## 1. The complete prime-unit criterion

For nonnegative integers s,m, define

    L=floor(m/(s+1)), P_s(m)= product_{k=0..L} binom(m-sk,k).

For L=0 this is 1. Let p be prime. If L>0, set B=p^h with h=floor(log_p L), and write L=rB+q (1≤r≤p−1, 0≤q<B); set b=floor(m/B) mod p.

- s=0: p∤P iff m mod B=B−1 (the ordinary full Pascal row).
- s not congruent to 0 or −1 modulo p: p∤P iff h=0 and (m−sj mod p)≥j for each 1≤j≤L. In particular L≤p−2 is necessary.
- Otherwise s>0. Put e=0 if s≡0 mod p and e=1 if s≡−1 mod p. Write a=v_p(s+e)>0.
  - If h>a, p divides P.
  - Require m mod B=B−1 when e=0, or 0 when e=1.
  - If h<a, the remaining test is b≥r for e=0, or b≤p−1−r for e=1.
  - If h=a, set c=(s+e)/B mod p (nonzero). The remaining test is precisely

        r=1, q≤p−2, and b+e−cu ≠0 mod p for each 0≤u≤q.

    There are exactly p−q−1 allowable high digits b, before intersecting with the actual interval of m. In particular L≤p^a+p−2 is necessary, a stronger cutoff than the naive (p−1)p^a. The last admissible physical m may depend on the interval.

### Proof

Use Lucas's digit criterion: binom(n,k) is a p-unit iff every digit of k is bounded by the corresponding digit of n. See [Granville's account of Lucas and Kummer](https://www.cecm.sfu.ca/organics/papers/granville/paper/binomial/html/node2.html); it also explains the cellular-automaton connection.

If h≥1, all the one-digit columns k=j, 0≤j<p, occur. If s≠0 mod p, the digits (m−sj mod p) are a permutation of 0,…,p−1. For all columns to survive, each digit must be ≥j. Summing both sides forces equality at every j, hence m≡0 and s≡−1. When h=0 only the literal one-digit comparison is needed; if all p−1 columns occur, the same argument holds. This proves the non-special branch.

In a special branch, for each i<h the column k=(p−1)p^i occurs. Its digit at i requires m_i−s(p−1)≡p−1 mod p, so m_i=p−1 when e=0 and m_i=0 when e=1. This is precisely the required lower block. If h<a, reduction modulo pB gives m−sk≡m (e=0) or m+k (e=1). No lower-digit carry occurs in the second case, because m's lower block is zero. The only remaining test compares the high digit against each 0≤j≤r. This yields the stated interval.

If h≥a, put A=p^a. The low a digits have already been forced when h≥a. Examine k=A+u with 0≤u<A. Modulo pA, the top digit of m−sk is b_a+e−cu, with b_a=floor(m/A) mod p and c=(s+e)/A mod p. This digit cannot be zero, since k's a-th digit is 1. If h>a, every u=0,…,p−1 occurs, producing a zero. If h=a and r≥2, the whole u<A bank also occurs and fails. If r=1, exactly u≤q occurs, and all k<A pass by the lower-block rule. Thus the condition is exactly the displayed finite interval; q≥p−1 is impossible because c is nonzero. This proves necessity and sufficiency, without an extrapolation from short rows.

## 2. Binary exact physical census

For p=2 and positive s, put e=s mod2, B=2^a, a=v2(s+e). Let L=floor(m/(s+1)). For L>0 the criterion simplifies to

    L≤B and m mod 2^(floor(log2 L)+1)
                       = (all ones if s even, all zeros if s odd).

The obstruction is a two-mark column at k=1+B. It coexists with all power-of-two columns in any row that extends beyond B; forcing their marked bits makes k=1+B even. Thus the all-odd diagonal product is a **finite** language of rows for every positive shear, even though individual odd coefficients recur indefinitely. A scalar XOR of coefficients cannot certify this universal AND predicate.

Exact maximum row and total number of rows (including m=0):

| slope | last m | number of odd products |
| --- | --- | --- |
| s even >0 | (s+1)(B+1)−2 | s+1+a(s+2)/2+(s/B+1)/2 |
| s odd | (s+1)(B+1)−B | s+1+a(s+1)/2+((s+1)/B+1)/2 |

Proof: L=0 contributes s+1 rows. For each h=0,…,a−1 the band 2^h≤L<2^(h+1) occupies (s+1)2^h consecutive m. Exactly (s+2)/2 survive when s is even (the final residue is all ones) and (s+1)/2 when odd. The last band L=B has length s+1; its endpoints have the right residues at exactly the counts in the table. For even s the band starts at residue B mod 2B and the last survivor has offset s−1; odd s starts at residue zero and has last surviving offset s+1−B. This proves the two maxima. Examples s=1: rows {0,1,2,4}; s=2: {0,1,2,3,5,7}. The natural cutoff is controlled by the valuation of s or s+1, not by Pisot number or growth rate.

## 3. All valuation depths without multiplying the product

Legendre's factorial formula gives

    v_p(P_s(m)) = sum_{j≥1:p^j≤m} sum_{k=0..L}
      [floor((m−sk)/p^j)−floor(k/p^j)−floor((m−(s+1)k)/p^j)].

Each term 0 or 1 is a literal boundary-crossing count. Each inner sum is a difference of three affine floor sums and can be computed by Euclidean floor-sum recursion in O(log m) arithmetic steps (normalize the slope and intercept modulo the denominator, reverse the positive-slope staircase by counting horizontal levels below its graph, and recurse with the smaller denominator). Thus O(log² m) arithmetic steps give the full valuation, including nonunit rows. This exact digit test does not infer the unit component. It is different from the source's pure exponential-grid product m!2^{C(m,2)}.

## 4. Archive and peer bridges

- [Deterministic Pascal borrow row test](https://github.com/eliottcassidy2000/abstract-structures/commit/5686867c8d4cd8faac865fa9b7dac3264a7e9cf8) controls a fixed row's uniform-column borrow distribution. Our sloping input changes the top row with k; the product's zero-valuation condition has a sharp two-mark failure rather than a variance criterion.
- [192 projective period versus Pascal carry lattice](https://github.com/eliottcassidy2000/numerology/commit/954854e9b63a521bf227fa4178282198133ed328) distinguishes two group carriers with the same numeral. Here 2^a is a physical column cutoff, not the period of any companion matrix.
- [Gilbreath odd-high-address Lucas borrow gate](https://github.com/eliottcassidy2000/translations/commit/0825103945a3ce6f481e62ca1c74698719cba91a): can the all-unit cutoff supply a witness to failure of a proposed one-row compressed stencil? The pulse-rank problem is distinct from an AND over all columns.
- Peer [two-clock safe-prime cycle packing congruence](https://app.slack.com/archives/C0CR5PHT4LR/p1798431852574709) keeps both prime clocks rather than a scalar divisibility read. Our classification likewise preserves the named low-block and high-digit resets before testing all factors. Can a similar *multiplicative* coefficient bank force an explicit bad column in a cycle-packing slice?

Neither the exact Lucas product criterion nor the prior spectrum settles Gilbreath, Collatz or Fermat primes. Priority amendment transferred; the scope of the genuinely new calculation is the sloping Pascal product.

## 5. Replay

245,738 exact assertions (six primes, s≤80,m≤500; binary last-row and count checks through s=150; literal binomial valuation comparisons through m=60). 
```python
from math import comb
def nu(n,p):
    i=0
    while n%p==0:n//=p;i+=1
    return i
def predicts(m,s,p):
    L=m//(s+1)
    if L==0:return True
    B=1;h=0
    while B*p<=L:B*=p;h+=1
    r,q=divmod(L,B)
    if s==0:return m%B==B-1
    if s%p not in (0,p-1):
        return h==0 and all((m-s*j)%p>=j for j in range(1,L+1))
    eps=int(s%p==p-1)
    a=nu(s+eps,p)
    if h>a:return False
    if m%B!=(0 if eps else B-1):return False
    b=m//B%p
    if h<a:return b<=p-1-r if eps else b>=r
    c=((s+eps)//B)%p
    return r==1 and q<=p-2 and all((b+eps-c*u)%p!=0 for u in range(q+1))
def lucas(n,k,p):
    while k:
        if k%p>n%p:return False
        k//=p;n//=p
    return True
def direct(m,s,p):
    return all(lucas(m-s*k,k,p) for k in range(m//(s+1)+1))
checks=0
for p in (2,3,5,7,11,13):
    for s in range(81):
        for m in range(501):
            assert predicts(m,s,p)==direct(m,s,p),(m,s,p)
            checks+=1
for s in range(1,151):
    eps=s%2;a=nu(s+eps,2);B=2**a
    last=(s+1)*(B+1)-(B if eps else 2)
    count=(s+1)+a*((s+1+1-eps)//2)+((s+eps)//B+1)//2
    hits=[m for m in range((s+1)*(B+1)) if predicts(m,s,2)]
    assert len(hits)==count and max(hits)==last,(s,len(hits),count,max(hits),last)
    checks+=2
for p in (2,3,5,7):
    for s in range(8):
        for m in range(61):
            L=m//(s+1)
            directval=sum(nu(comb(m-s*k,k),p) for k in range(L+1))
            val=0;P=p
            while P<=m:
                val+=sum((m-s*k)//P-k//P-(m-(s+1)*k)//P for k in range(L+1));P*=p
            assert val==directval;checks+=1
print(checks,"exact checks")

```
