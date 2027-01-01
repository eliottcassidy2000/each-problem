# Signed overlap intervals and the first matching tie-break for Hamilton counts

Use the consecutive-up, longer-down tournament and a fixed number $k$ of flipped long arcs. This extends the [one-chord signed cancellation](https://github.com/eliottcassidy2000/each-problem/commit/4e0ce57f12bd0c656763266be796707dd6a5084e) and [extremal endpoint theorem](https://github.com/eliottcassidy2000/each-problem/commit/d324b0b1cf8396e8fb186340c96a926dcf31100f). The two results below use the same singleton rule, but the first counts odd-cycle packs and the second counts Hamilton paths directly.

## 1. The signed color count survives overlapping gaps

A free interval admits a background monomer or an odd interval of length at least three with multiplicity two. Also allow distinct path colors $i$ with sign $u_i=\pm1$ per occupied vertex. Each path run is a consecutive tile of length at least one. Adjacent singleton tiles of the same path color are forbidden. Put
$$a=1+\sum_i u_i,\qquad A_a(z)=\frac{1-z^2}{1-az-z^2-az^3}.$$
The full signed generating function is **exactly** $A_a$, depending only on the signed count, not the number of colors. For a singleton pin of color $i$ immediately to the left divide by $1+u_i z$. For two active singleton pins of colors $i,j$ the answer, treating the empty middle as forbidden for equal colors, is
$$
 \frac{A_a(z)}{(1+u_i z)(1+u_j z)}
 - \frac{\mathbf1_{i=j}}{1+u_i z}.
$$
Inactive boundary colors impose no ban on the interior; an empty gap still needs the direct adjacency test.

Indeed, if $A$ counts all words, those allowed after singleton $i$ have series $B_i=A-u_i z B_i$. The first-tile decomposition is
$$
 A=1+\left(z+\frac{2z^3}{1-z^2}+\sum_i\frac{z^2}{1-u_i z}\right)A+\sum_i u_i z B_i .
$$
Each path color contributes $u_i(z+z^3)/(1-z^2)$ to the multiplier of $A$, the background one positive copy. The right-boundary formula follows by deleting a final singleton of color $j$, keeping the empty-gap convention.

**Literal application to two overlapping new arcs.** Take four distinct endpoints with both tails below both heads. Count packs using both new arcs and cut them at those arcs. There are exactly two reconnections: each head returns to its own tail (two cycles), or the heads return to the opposite tails (one cycle). Each return path starts with its highest run at its prescribed head and ends with its lowest run at its prescribed tail. The two pinned runs of each path are distinct since its head is above its tail. Enumerate their lengths and reject intersecting pins. All intermediate runs of that path lie strictly between its pins. On each free interval between pinned runs the eligible colors are therefore fixed. Use the series above, multiplying by the sign weights of the pins too. This counts actual directed paths: disjoint consecutive runs of a color must be traversed high to low, with the singleton ban exactly the forbidden descending distance one. Remaining base cycles are odd intervals because starting at their minimum they must climb consecutively until they close.

In the separate-cycle case take an odd filter for each path, i.e. evaluate the whole product at signs $(+,+),(-,+),(+,-),(-,-)$ and combine with coefficients $1,-1,-1,1$. These include the two factors of 2 for the marked odd cycles. In the joined case use only $(+,+)$ minus $(-,-)$ for odd **total** length and multiplicity two. A forbidden two-cycle from an immediate reverse would be even and is removed by the separate-cycle filter; in the joined case it cannot arise because the two endpoints belong to different paths. Background cycles avoid every pin. Thus no extra use of a deleted arc survives.

In a doubly active interval the four effective counts are $3,1,1,-1$. So **the signed part need not be polynomial**: rather, it drops from the three-color pole to at most the one-color Tribonacci rate, reflected at the negative sign. In singly active intervals the counts are $2,0$, recovering the earlier cancellation. This calculation covers the bank using both new arcs; packs using fewer marked arcs are not included.

## 2. An exact second exponential scale selects the matching, up to at most one swap

In the eventual optimal collars label the low endpoints $1,\ldots,k$ and the high endpoints by their distances $1,\ldots,k$ counted inward from the right, so label $j$ means physical vertex $n+1-j$. Let $\pi$ match these labels, and $H_\pi(n)$ be its Hamilton path count. For $k\ge2$ put $z=1/\lambda_k$, where $\lambda_j^3=j\lambda_j^2+\lambda_j+j$ is the positive growth root, and let
$$C_k=\frac{1-z^2}{kz+2z^2+3kz^3}.$$
Define
$$
 f_k=1,\qquad
 f_i=z\big(i+\mathbf1_{i=1}+z\,\mathbf1_{i=k-1}\big)\quad(1\le i<k).
$$
Then, for any two matchings,
$$
 H_\pi(n)-H_\sigma(n)=
 \frac{(k-1)!\,C_k\,z^{2(k-1)-n}}{(1+z)^2}
 \left(\sum_i f_i f_{\pi(i)}-\sum_i f_i f_{\sigma(i)}\right)
 +O_k(\lambda_{k-1}^n).
$$

**Proof.** For paths using all $k$ chords the two singleton boundaries change a count only through the corrective term $-1/(1+z)$ of the free **path** transfer with $k+1$ positive colors and no background. Thus the difference is bounded. Paths using at most $k-2$ new arcs cost $O_k(\lambda_{k-1}^n)$ on dropping all pin and forbidden-arc conditions.

Omit exactly the arc $(i,\pi(i))$. First allow its deleted descending direction. This overcount is $O_k(\lambda_{k-1}^n)$: if that descending arc occurs, its color may occupy the middle inside the two runs incident to the connector, but only in an initial and a final interval there. Indeed all earlier runs of this color are strictly higher than the run ending at the high label, and all later runs are strictly lower than the run beginning at the low label. If the two forced lengths inside the middle are $a,b$, at most $k-1$ colors remain in the intervening $n-2k-a-b$ sites. Summing the resulting bounds costs at most a constant times $\sum_{a,b\ge0}\lambda_{k-1}^{-a-b}<\infty$ relative to the displayed rate. Cutting runs at the two collar boundaries only costs constant factors: for each truncated run record whether it continues outside, and if truncation creates a forbidden neighboring singleton pair merge that pair with a flag to undo it. Equivalently enumerate the lengths of the at most two partial runs at the ends and sum the resulting geometric tails. All other deleted directions are automatically absent since their new arcs are used.

Each of the $(k-1)!$ orders now has $k$ segment colors. Every color has a pin. Omitting the innermost low pin $k$ leaves the baseline $k-1$ compact singleton pins, hence factor $z^{k-1}/(1+z)$. Omitting $i<k$ leaves one gap of two sites ending at pin $i+1$. There are exactly $i$ available earlier colors including the unpinned one. A singleton free tile can choose $i-\mathbf1_{i>1}$ of them because of the previous singleton. Alternatively the pin fills both sites. In this latter case, and only if this is the last pin, its boundary factor improves from $1/(1+z)$ to 1. The extra site costs $z$. The ratio to baseline is precisely $f_i$. The same argument applies at the other end. Boundary colors can agree, but only the bounded correction sees that agreement. The nonpositive-dominant roots cause no growing remainder: the other two roots of the characteristic cubic are nonreal of modulus $\sqrt{k/\lambda_k}<1$ (the polynomial is negative on the negative axis). Boundary denominators at $-1$ have at most a simple pole after cancellation. Multiplying the two factors and summing gives the formula.

Finally $\sum_i f_i^2-\sum_i f_i f_{\pi(i)}=\tfrac12\sum_i(f_i-f_{\pi(i)})^2$. For $k=2,3$ the entries strictly increase. For $k\ge4$ only $f_1=f_2$ ties, all subsequent inequalities are strict by $1/z=k+z+kz^2$. Thus for $k=2,3$ the eventual unique maximizer is $i\mapsto n+1-i$. For every fixed $k\ge4$ only this matching and its outermost two-head swap can possibly win eventually. This comparison does not decide between the two.
