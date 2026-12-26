# The h5 de Bruijn code: individual injectivity and a three-plane fill

Use the [peer's binary triple register](https://app.slack.com/archives/C0CR5PHT4LR/p1798303554794779) with length m>=3. Let initial history be aaa, final history fff and free middle bits b_0,...,b_(m−4). Set B=sum b_j 8^j. Read physical digits low-to-high as in the peer's X_j=3(1−c)+4d and Y_j=6b+(1−a) rule. Then exactly
X=X_0−3a−20B+76·8^(m−3) f,
Y=Y_0−19a−128B+384·8^(m−3) f,
where X_0=3(8^m−1)/7 and Y_0=(8^m−1)/7.
For X the first fixed initial value contributes -3a, each newly appended interior bit contributes +4·8^j−3·8^(j+1), and the final three fixed bits contribute by the same rule except the last has no next slot. For Y the first bit across the initial window contributes 5+5·8−8²=−19. Each free bit contributes 6·8^(j+2)−8^(j+3)=−128·8^j; the first final bit contributes 6·8^(m−1), the others never enter Y.

Each of X and Y individually recovers (a,f,B). The two f bands are disjoint because B<8^(m−3)/7, so their spans are smaller than the f separation. Inside a band X mod 20 separates a=0 from 1, and Y mod128 does the same. Then one exact division recovers B. In particular there are no collisions in either literal address before the nonlinear tournament count.

At fixed a,f, a literal three-plane arithmetic sum fills an interval: for three independently chosen free words,
(X_0'−X(B1))+2(X_0'−X(B2))+4(X_0'−X(B3))=20(B1+2B2+4B3),
where X_0' includes the fixed endpoint correction. Each octal digit becomes exactly b1+2b2+4b3 in 0,...,7 with no carries, yielding each multiple of 20 between 0 and 20(8^(m−3)−1) uniquely. This is the requested three-plane address identity. It still requires a physical total that combines the three X ports linearly with those weights; the identity is not an absolute Hamilton-count interval and cannot substitute for that construction.