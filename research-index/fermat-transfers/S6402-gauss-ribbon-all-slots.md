# S6402: arbitrary-slot Gauss ribbon inventory
Source: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/gauss_disk_marked_ternary_tournament_20261130/README.md

**Proved.** Let Q_q count ordered q-slot Hamilton path covers of R(a,b), allowing empty slots. Put F_a^±=(1±1/q)^a. Then
Q_q/q^(a+b+3)=1+(F_a^+−F_a^−+F_b^+−F_b^−)/q+(F_a^+ F_b^+ + F_a^− F_b^−)/q².

Proof: sum over all q-color assignments, and apply the odd-cycle pack formula to each color separately. A cycle of length l contributes 2q^(1−l) if monochromatic; disjoint cycles have independent colors. In the ribbon all cycles share the middle anchor. Single-interval cycles use two anchors and odd-sized spacer subsets, while combined cycles use three anchors and even-sized spacer subsets. Binomial even/odd extraction gives the formula. At q=1 this reproduces (1+2^a)(1+2^b); at q=2 it reproduces the archived two-slot formula. For a=b=1, Q_q=q^5+6q^3+2q; direct inspection gives three directed triangles and one directed pentagon. Thus the normalized slot polynomial in z=1/q reads the full named length histogram (not cycle intersections since all meet). For fixed q the same exponential lower bound Q_q≥q^(a+b+3) remains; no unrestricted Chan–Pak inverse. The bridge is literal color consumption, rather than interpreting q as a geometric disk coordinate.
