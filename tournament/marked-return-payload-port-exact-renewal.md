# Arbitrary sink payloads: exact marked-return transfer and the renewable multiplicative port

Extend the [chain-return port](https://app.slack.com/archives/C0CR5PHT4LR/p1798275740748269) and the [same-old-port two-layer update](https://app.slack.com/archives/C0CR5PHT4LR/p1798275800570319). The payload does not have to be transitive.

Let A be a tournament with chosen port a. Write H=H(A), L=H(A−a), and U=U_A(a) for the number of ordered pairs of disjoint paths that cover A, where the second starts at a, while the first may be empty. Let R be any nonempty tournament. Form B from R by adding a sink b. Orient the cut A→B and reverse exactly a→b to b→a to get G. Write h=H(R) and k=sum_(S⊂V(R)) H(R[S])H(R[V(R)−S]), with H(empty)=1. Then:
```
            H(G) = h H + k U;
          U_G(a) = 2 k U − h L;
        H(G−a) = h L;
          U_G(b) = H(G).
```
In particular, at a port with U=H, the new sink port has U=H again, and the same operation multiplies H by the exact odd multiplier h+k. This is multiplicative, not renewable addition of 2.

## Counting

- A Hamilton path not using the return goes through all A then B; since b is a sink of B and R is nonempty, b cannot be its first site, so the missing a→b causes no exception. There are hH such paths. A path using b→a splits A into its path before the return (possibly empty) and its path starting at a; likewise splits R into the parts before b and after visiting A again. These choices are precisely U and k. The missing edge cannot affect the first contact with B because the first A part excludes a. If b is first in its block it is also not affected.
- In the marked cover with second path starting at a, b→a cannot occur. There are U choices on A and 2k ways to assign R to the two B runs and attach b at the end of one of them. The missing a→b invalidates exactly the case that the second A part is just a and its B part is just b: there are hL such covers. Deleting a leaves an ordered join, hence hL Hamilton paths.
- For the marked cover starting the second path at b, if the return is unused then the second path is the singleton b and the first covers the join A→R (hH). If it is used it must be the first arc of the second path; split A and R as in the first bullet, again kU.

Appending preserves strength when A is strong (or A is a singleton). Every R vertex reaches A via b; from A it is immediately reachable. The vertex b is reachable via R, even from a.

## Consequences for the safe pair

For the displayed pair with H=(227,229), U=(896,896), L=(109,111), repeat using the same old port. Writing differences in founder order, the initial (deltaH,deltaU,deltaL)=(-2,0,-2). After the first payload the differences are (-2h,2h,-2h). After the second, deltaH=2h_1(k_2−h_2) and deltaU=2h_1(2k_2+h_2), while deltaL=-2h_1h_2. Since k>=2h, the second gap is exactly +2 iff h_1=h_2=1 and k_2=2. This forces the second payload to be a singleton: if it has more sites the sum for k has additional positive proper-subset terms. Any transitive first payload works; the argument only needs its H=1 condition. Further same-port layers strictly increase the positive gap, since deltaU>0, deltaL<0 and h>=1. Thus arbitrary nonempty payloads at the original port cannot give a third +2 layer.

In contrast, continuing at each new b gives a renewable product of h+k. For example a four-site payload with skew orientation encoded by mask 4 in lexicographic i<j order (bit 1 directs i→j) has h=5 and k=32, giving the prime multiplier 37 on five new vertices. Direct subset enumeration gives multiplier sets {3}; {5}; {9,15}; {17,27,37} for payload orders 1 through 4. Oddness follows since k pairs complementary subsets and H(R) is odd. This does not prove exact general Hamilton-count attainment.
