---
title: "LLMs Can't Jump und abduktives Schließen"
description: "Eine Reflexion über abduktives Schließen, subjektive Erfahrung und die Frage, warum Sprachmodelle bestehende Erklärungen zwar weiterführen können, aber noch immer Mühe haben, echte wissenschaftliche Begriffssprünge zu vollziehen."
pubDate: 2026-07-29
category: "Forschungsnotizen"
tags: ["Abduktives Schließen", "LLM", "KI für die Wissenschaft", "Wissenschaftliche Entdeckung", "Philosophie der KI"]
image: /assets/blogs/abr4dl/ai-discovery.jpeg
---

Vor einigen Tagen stieß ich auf Tom Zahavys Aufsatz [**LLMs Can't Jump**](https://philsci-archive.pitt.edu/28024/), der mich sofort an eine Reihe von Notizen erinnerte, die ich letzten Sommer gemacht hatte.

Ich hatte gerade eine Einstein-Biografie zu Ende gelesen und war tief fasziniert von einer Form des Schließens, die weit weniger Aufmerksamkeit erhält als Deduktion oder Induktion: dem **abduktiven Schließen**. Ich begann nachzuzeichnen, wie Abduktion im Deep Learning eingesetzt worden war, und fasste das Material schließlich in einer Einführung mit dem Titel *Abductive Reasoning in Deep Learning* zusammen.

Ein Jahr später interessiert mich längst nicht mehr nur die Frage, wie man einem Modell ein abduktives Modul hinzufügen kann. Die Frage ist grundlegender geworden:

> Wenn Sprachmodelle wissenschaftliche Artikel verfassen, Theoreme beweisen und Werkzeuge nutzen können – warum könnten sie dennoch daran scheitern, eine echte wissenschaftliche Entdeckung zu machen?

„Can't jump“ bedeutet für mich nicht, dass sich ein Modell überhaupt nicht vorwärtsbewegen kann. Moderne LLMs bewegen sich bemerkenswert sicher durch einen bestehenden Raum aus Sprache und Begriffen. Schwierig bleibt jedoch, die Repräsentation des Problems selbst zu verändern: einen Erklärungsrahmen vorzuschlagen, der zuvor nicht nahelag und auf den ersten Blick sogar falsch wirken mag.

Genau diese Art von Sprung versucht das abduktive Schließen zu beschreiben.

## Was ist abduktives Schließen?

Deduktion, Induktion und Abduktion gehen von unterschiedlichen Informationen aus und verfolgen unterschiedliche Ziele.

| Schlussform | Gegeben | Ziel |
| --- | --- | --- |
| Deduktion | Eine Regel und ein Einzelfall | Eine notwendige Folgerung |
| Induktion | Wiederholte Fälle und Ergebnisse | Eine allgemeine Regel |
| Abduktion | Eine Beobachtung und Hintergrundwissen | Eine plausible Erklärung |

Die klassische Form der Abduktion ist einfach. Wir beobachten eine überraschende Tatsache `O`. Wäre eine Hypothese `H` wahr, dann wäre `O` nicht länger überraschend. Deshalb betrachten wir `H` als eine Erklärung, die es wert ist, geprüft zu werden.

Die entscheidenden Wörter sind nicht *wahr* oder *bewiesen*, sondern **plausibel** und **prüfenswert**. Abduktion garantiert keine Wahrheit. Dieselbe Beobachtung kann zahlreiche Hypothesen stützen, weshalb ein guter abduktiver Prozess durch Vorhersagen, Experimente und versuchte Falsifikation fortgeführt werden muss.

![Ein einzelner fallender Apfel kann zu Erklärungen auf sehr unterschiedlichen Ebenen führen.](/assets/blogs/abr4dl/history.jpeg)

## 1. Vergangenheit, Gegenwart und Zukunft: Muss Denken sequenziell sein?

> Die Unterscheidung zwischen Vergangenheit, Gegenwart und Zukunft ist nur eine hartnäckig anhaltende Illusion.
>
> - Albert Einstein, Brief an die Familie von Michele Besso, 1955

Diesem Satz wird oft weit mehr philosophisches Gewicht aufgebürdet, als sein physikalischer Kontext trägt. Für mich eignet er sich besser als Denkanstoß denn als Beweis dafür, dass die Zeit nicht existiert: **Können spätere Belege verändern, was ein früheres Ereignis bedeutet?**

Wir beschreiben Intelligenz häufig als vorwärtsgerichtete Kette. Die Vergangenheit liefert Bedingungen, die Gegenwart führt eine Berechnung aus, und die Zukunft wird zu deren Ergebnis. Bedingte Wahrscheinlichkeit wird oft genau so erzählt. Die Vorhersage des nächsten Tokens folgt derselben scheinbaren Richtung: Gegeben ein Präfix, sage die wahrscheinlichste Fortsetzung vorher, hänge sie an den Kontext an und schreite erneut voran.

Menschliches Verstehen verhält sich nicht immer so.

Ein späterer Hinweis kann unsere Deutung eines früheren Ereignisses grundlegend verändern. Eine neue Erfahrung kann eine alte Erinnerung neu ordnen. Das Gedächtnis ist keine unangetastete Aufzeichnung, die einfach aus einem Speicher abgerufen wird; es wird unter dem Einfluss unseres gegenwärtigen Zustands, unserer Überzeugungen und unserer Absichten rekonstruiert. Die Geschichtsphilosophie betont einen verwandten Gedanken: Jede Epoche schreibt eine Geschichte, die nicht nur die Vergangenheit offenbart, sondern auch die Fragen und Werte der Epoche, die sie verfasst.

Genau das entnehme ich der Formulierung **„Erinnerung entwickelt sich mit Blick auf die Zukunft.“**

Abduktion ist daher nicht einfach rückwärts abgespielte Inferenz. Wenn eine neue Beobachtung eintrifft, fragt sie danach, welche Darstellung der Vergangenheit die Gegenwart stimmig macht. Zukünftige Evidenz wirkt an der Konstruktion vergangener Bedeutung mit; die Vergangenheit ist kein unveränderliches Präfix mehr.

Hier liegt eine Kluft zwischen Next-Token-Vorhersage und Verstehen. Vorhersage verlängert eine Sequenz. Verstehen muss manchmal zu dieser Sequenz zurückkehren und revidieren, wovon sie überhaupt handelte.

## 2. Das Gehirn als Abduktionsmaschine

> Das Gehirn ist eine **Abduktionsmaschine**, die fortwährend abduktiv zu beweisen versucht, dass die beobachtbaren Gegebenheiten in ihrer Umgebung **eine kohärente Situation bilden**.
>
> - [Jerry R. Hobbs, ACL 2013 Lifetime Achievement Award](https://aclanthology.org/J13-4001/)

Diese Aussage zielt unmittelbar auf den Begriff der Erklärung.

Menschen empfangen nicht passiv eine bereits vollständig interpretierte Welt. Wir ordnen fortlaufend Fragmente aus Sinneswahrnehmungen, Erinnerungen und Hintergrundwissen zu Situationen, die Sinn ergeben. Wir hören einen Aufprall, bemerken, dass eine Tasse vom Tisch verschwunden ist, und entdecken Scherben auf dem Boden. Wir schließen daraus, dass die Tasse heruntergefallen ist. Dieser Schluss könnte falsch sein, doch er verbindet ansonsten isolierte Beobachtungen zu einem einzigen Ereignis.

Wissenschaftliche Forschung funktioniert ganz ähnlich. Forschenden wird nur selten ein perfekt spezifiziertes Problem mit bekannter Lösung vorgelegt. Sie stehen vor Beobachtungen, die noch keine Theorie bilden.

### Galilei: Von fallenden Körpern zu einem Bewegungsgesetz

Galileis Untersuchungen fallender Körper verwandelten eine vage Frage – warum fallen Gegenstände? – in eine messbare: Wie verändert sich die Geschwindigkeit im Laufe der Zeit? Durch Idealisierung, Experiment und mathematische Beschreibung ließ sich der freie Fall bei Abwesenheit von Luftwiderstand annähernd als gleichmäßig beschleunigte Bewegung modellieren.

![Galilei: Von Beobachtungen fallender Körper zur gleichmäßig beschleunigten Bewegung.](/assets/blogs/abr4dl/galileo.jpeg)

Der entscheidende Schritt bestand nicht bloß darin, zu `v = at` zu gelangen. Er bestand darin, eine neue Erklärungsebene vorzuschlagen, auf der sich natürliche Bewegung durch mathematische Beziehungen zwischen Zeit, Weg und Geschwindigkeit beschreiben lässt.

### Newton: Vom Apfel auf der Erde zur universellen Gravitation

Newton trieb die Frage weiter. Konnte derselbe Einfluss, der einen Apfel zur Erde zieht, auch den Mond und die Planeten lenken? Die Geschichte vom Apfel mag legendäre Züge tragen, doch sie erfasst einen echten Begriffssprung: Irdisches Fallen und himmlische Bewegung wurden in einem einzigen Erklärungsrahmen zusammengeführt.

![Newton: Von einem fallenden Apfel zur universellen Gravitation.](/assets/blogs/abr4dl/newton.jpeg)

Die Stärke der Hypothese lag nicht darin, bereits Beobachtetes noch einmal anders zu formulieren. Sie brachte zuvor getrennte Phänomene in einen Zusammenhang und erzeugte neue Vorhersagen, die überprüft werden konnten.

### Einstein: Von äquivalenten Massen zur Geometrie der Raumzeit

Einstein nahm die bemerkenswerte Äquivalenz von träger und schwerer Masse ernst und erhob sie zum Äquivalenzprinzip. Gravitation ließ sich daraufhin nicht mehr bloß als gewöhnliche Kraft zwischen Körpern begreifen, sondern als Ausdruck der Geometrie der Raumzeit.

![Einstein: Vom Äquivalenzprinzip zur Allgemeinen Relativitätstheorie.](/assets/blogs/abr4dl/einstein.jpeg)

Die Allgemeine Relativitätstheorie entstand nicht durch mechanische Erweiterung des zweiten Newtonschen Gesetzes. Sie erforderte ein neues Verständnis des Zusammenhangs zwischen Kraft, Bewegung, Bezugssystemen und Geometrie. Eine Entdeckung dieser Art fügt einer alten Gleichung nicht einfach das nächste Symbol hinzu; sie verändert, welche Begriffe überhaupt in die Gleichung gehören.

Dasselbe umfassende Phänomen – das Fallen – erhielt im Verlauf der Wissenschaftsgeschichte Erklärungen auf völlig unterschiedlichen Ebenen. Abduktion bewahrt jene Offenheit, die nötig ist, um von der Beobachtung zur Hypothese überzugehen und von der Hypothese wieder zur Welt zurückzukehren.

## 3. Warum Abduktion ein Prozess mit hoher Entropie ist

Es gibt keinen eindeutigen Erklärungspfad von einer Beobachtung zur nächsten. Theorie, gesunder Menschenverstand, Analogie, Vorstellungskraft und selbst irrige Intuition können allesamt Kandidaten für Hypothesen hervorbringen. In diesem Sinne weist die **Phase der Hypothesengenerierung in der Abduktion eine hohe Entropie** auf: Sie muss Alternativen offenhalten, statt Unsicherheit vorschnell zu einer einzigen Antwort zu verdichten.

Wissenschaft darf jedoch nicht bei hoher Entropie stehen bleiben. Hypothesenkandidaten müssen auf Konsistenz geprüft, zur Ableitung von Vorhersagen genutzt, experimentell getestet und Gegenbelegen ausgesetzt werden. Ein vollständiger abduktiver Prozess umfasst daher zwei gegenläufige Bewegungen:

1. **Divergenz:** mehrere Erklärungen für eine Beobachtung erzeugen.
2. **Konvergenz:** mithilfe neuer Evidenz Erklärungen ausschließen und das aktuelle Weltmodell aktualisieren.

Sprachmodelle erwecken leicht den Eindruck, die Erklärung sei bereits abgeschlossen. Sie verwenden mühelos Formulierungen wie „nicht X, sondern Y“, „im Wesentlichen“ und „letztlich“ und verdichten ein mehrdeutiges Problem zu einer selbstsicheren Erzählung. Niedrige Entropie in der Sprache ist jedoch nicht dasselbe wie Gewissheit im Wissen – und keines von beiden ersetzt experimentelle Bestätigung.

Das Problem sollte nicht allein auf Next-Token-Vorhersage reduziert werden. Ein prädiktives Trainingsziel kann reichhaltige Regelmäßigkeiten erlernen und unerwartete Kombinationen hervorbringen. Die tiefere Frage lautet, was geschieht, nachdem ein Modell eine Hypothese vorgeschlagen hat. Sucht es aktiv nach Evidenz, an der die Hypothese scheitern könnte? Kann es ein Experiment entwerfen, das zwischen konkurrierenden Erklärungen unterscheidet? Führt Rückmeldung aus der Welt zu einer dauerhaften Revision seines Gedächtnisses und seiner Begriffe?

Ohne diese Schritte bleibt eine Hypothese womöglich nur ein plausibel klingender Absatz.

## 4. Subjektive Erfahrung: Wahrnehmung als Hypothese

> Ich erlebte die „subjektive Erfahrung“ rosafarbener Elefanten, die vor mir schwebten. Diese rosafarbenen Elefanten sind eine Hypothese über die Außenwelt – eine Hypothese, die meinen gegenwärtigen inneren Zustand erklärt. Die Besonderheit subjektiver Erfahrung liegt nicht in einer geheimnisvollen Substanz, sondern in ihrer hypothetischen Natur.
>
> - [Geoffrey Hinton, Nobelpreisvorlesung 2024](https://www.nobelprize.org/prizes/physics/2024/hinton/lecture/)

Hinton beschreibt subjektive Erfahrung als eine Hypothese über die Außenwelt. Wir empfangen nicht zuerst eine absolute, interpretationsfreie Wirklichkeit, um erst danach über sie nachzudenken. Was wir „sehen“, enthält bereits den Versuch des Gehirns, sensorische Signale zu erklären.

Rosafarbene Elefanten müssen in der Außenwelt nicht existieren und können dennoch einen realen inneren Zustand beschreiben. Wahrnehmung ist somit kein transparentes Fenster zu den Tatsachen. Sie ist eine abduktive Interpretation, die durch sensorische Eingaben eingeschränkt wird.

Das hilft zu erklären, warum wissenschaftliche Entdeckung nicht ausschließlich innerhalb der Sprache stattfinden kann. Ein Modell, das zwischen Texten zirkuliert, kann Erklärungen neu kombinieren, die Menschen bereits aufgeschrieben haben, verfügt aber nicht zwangsläufig über eine stabile Wahrnehmungs-Handlungs-Schleife, durch die es wirklich neue Beobachtungen erzeugen kann. Ein Vision-Language-Modell mag beginnen, „etwas zu sehen“, doch ein Kamerastrom allein ergibt noch keine subjektive Erfahrung und keine wissenschaftliche Entdeckung. Die zentralen Fragen lauten, ob ein System fähig ist:

- eine Beobachtung von ihrer Interpretation zu unterscheiden;
- zu erkennen, dass eine bestehende Erklärung eine Anomalie nicht abdeckt;
- wirklich konkurrierende Hypothesen zu erzeugen;
- zu handeln, um neue Evidenz zu gewinnen;
- sein Gedächtnis und Weltmodell zu revidieren, wenn Evidenz den Erwartungen widerspricht.

Verankerung in der Realität (*Grounding*) bedeutet nicht bloß, ein Sprachmodell um einen weiteren Sensor zu ergänzen. Sie bedeutet, die Hypothesen des Modells mit einer Außenwelt in Kontakt zu bringen, die frei ist, sie zu widerlegen.

## 5. Warum kann ein LLM nicht „springen“?

![Neugier, Vorstellungskraft und Kreativität: Von fallenden Äpfeln zur Allgemeinen Relativitätstheorie.](/assets/blogs/abr4dl/curiosity.jpeg)

LLMs können zweifellos neue Sätze erzeugen und Ideen auf Weisen kombinieren, die so wörtlich nie in ihren Trainingsdaten standen. „Can't jump“ sollte daher nicht als Behauptung missverstanden werden, Modelle könnten nur kopieren.

Eine präzisere Deutung lautet wohl, dass heutige LLMs stark darauf optimiert sind, **sich innerhalb einer bestehenden Repräsentation zu bewegen**, aber nicht gleichermaßen darauf, **die Repräsentation selbst neu zu konstruieren**. Ein Modell kann zehn Erklärungen erzeugen, ohne die Konsequenzen tragen zu müssen, wenn eine davon scheitert. Es kann Zweifel simulieren, ohne ein Weltmodell zu pflegen, das durch eine ungelöste Anomalie nachhaltig aus dem Gleichgewicht gerät.

Ein wissenschaftlicher Sprung umfasst mindestens vier Operationen:

1. Eine Anomalie bemerken, die sich mit der gegenwärtigen Theorie nicht ohne Weiteres erklären lässt.
2. Eine Hypothese vorschlagen, die die Struktur des Problems verändert.
3. Eine Vorhersage ableiten, die die neue Erklärung von ihren Konkurrentinnen unterscheidet.
4. Der Wirklichkeit die Entscheidung überlassen, welche Erklärung standhält.

Sprachmodelle sind bereits zu mächtigen Assistenten für die zweite Operation geworden und können zur dritten beitragen. Die erste erfordert langfristigen, aktiven Kontakt mit der Welt. Die vierte erfordert Experimente, Werkzeuge, Gedächtnis und eine verlässliche Rückkopplungsschleife. Ohne diese beiden Enden bleibt ein Modell eher ein außerordentlich kenntnisreicher Erklärungsgenerator als ein eigenständiger wissenschaftlicher Entdecker.

## 6. Abduktives Schließen im Deep Learning

Abduktion ist nicht nur ein philosophisches Thema. Sie kann zu einer expliziten rechnerischen Stufe in einem Deep-Learning-System werden. Statt lediglich ein Label vorherzusagen, sucht ein Modell nach latenten Hypothesen, die Daten, Nebenbedingungen und Hintergrundwissen gemeinsam erklären.

Eine repräsentative Formulierung ist Zhous [Abductive-Learning-Framework](https://doi.org/10.1007/s11432-018-9801-4), das maschinelles Lernen mit logischem Schließen verbindet: Ein Lernmodell übernimmt die Wahrnehmung aus Daten, während logische Abduktion Interpretationskandidaten unter Berücksichtigung von Domänenwissen revidiert. Beide Komponenten verbessern sich durch ihre Widersprüche, statt als isolierte Phasen nebeneinander zu laufen.

Mehrere Forschungsrichtungen fügen sich auf natürliche Weise in diese Perspektive ein:

- **Schwache Überwachung und Label-Revision:** latente Labels erschließen, die verrauschte Beobachtungen bestmöglich mit Domänenregeln in Einklang bringen.
- **Neuro-symbolisches Lernen:** neuronale Modelle für die Wahrnehmung und symbolische Systeme für das Erzeugen und Prüfen von Erklärungen nutzen, sodass Nebenbedingungen und Fehler beide Seiten aktualisieren.
- **Anomalie- und Fehlerdiagnose:** aus beobachteten Symptomen mögliche Ursachen erschließen und zusätzliche Tests auswählen, die zwischen ihnen unterscheiden.
- **Kausale und wissenschaftliche Entdeckung:** aus korrelierten Beobachtungen Kandidaten für zugrunde liegende Mechanismen vorschlagen und sie durch Interventionen oder Experimente bewerten.
- **Computer Vision und verkörperte Intelligenz:** aus unvollständigen Ansichten Szenenzustände, Absichten und unbeobachtete Ereignisse erschließen und anschließend handeln, um Belege zu sammeln.
- **Agentenplanung:** wenn eine Aktion fehlschlägt, die Ursache des Scheiterns erschließen und das Aufgabenmodell revidieren, statt lediglich eine andere Aktion auszuprobieren.

Diese Richtungen teilen eine gemeinsame Verschiebung. Lernen ist nicht länger nur eine Abbildung von `x -> y`; es ist zugleich eine Suche nach einer Hypothese `H`, unter der Beobachtungen, Vorwissen und spätere Evidenz das kohärenteste Ganze bilden.

Kohärenz allein ist jedoch noch keine Wahrheit. Ein leistungsfähiges abduktives System kann eine raffinierte Halluzination hervorbringen. Abduktion muss daher an kontrafaktische Vorhersagen, aktives Experimentieren, kausale Intervention und kalibrierte Unsicherheit gekoppelt sein. Andernfalls haben wir lediglich die Fähigkeit eines Sprachmodells zur Rationalisierung neu benannt.

## Vom Antworten zum Entdecken

![Könnte eine KI ausgehend von einem fallenden Apfel die Allgemeine Relativitätstheorie wiederentdecken?](/assets/blogs/abr4dl/ai-discovery.jpeg)

Galilei, Newton und Einstein gelangten nicht zur Allgemeinen Relativitätstheorie, indem sie ein Wort nach dem anderen vorhersagten. Zwischen ihnen lagen wiederholte Umbrüche in Beobachtung, mathematischer Sprache und Erklärungsrahmen.

Genau das macht abduktives Schließen für mich so faszinierend. Es erlaubt einer unbewiesenen – und möglicherweise falschen – Erklärung in Erscheinung zu treten, bevor es von ihr verlangt, zur Prüfung in die Welt zurückzukehren. Ein großer Teil der menschlichen Zivilisation ist aus dieser disziplinierten Unsicherheit hervorgegangen.

Eine künftige KI, die an wissenschaftlicher Entdeckung teilhaben kann, wird daher mehr benötigen als ein längeres Kontextfenster, eine höhere Parameterzahl oder eine flüssigere Gedankenführung (*Chain-of-Thought*). Sie wird eine Schleife benötigen:

> **Eine Anomalie beobachten, Hypothesen erzeugen, Vorhersagen ableiten, Experimente durchführen, Widerlegung akzeptieren und das Gedächtnis umschreiben.**

Next-Token-Vorhersage kann ein wichtiger Baustein dieser Schleife sein, doch sie ist nicht die Schleife selbst.

Der eigentliche Sprung beginnt vielleicht in dem Moment, in dem ein Modell nicht mehr nur fragt: „Was ist die wahrscheinlichste nächste Aussage?“, sondern zu fragen beginnt: **Was wäre, wenn die Art und Weise, wie wir die Welt bisher erklärt haben, selbst falsch ist?**

## Literatur

1. Zahavy, Tom. ["LLMs Can't Jump."](https://philsci-archive.pitt.edu/28024/) PhilSci-Archive, 2026.
2. Douven, Igor. ["Abduction."](https://plato.stanford.edu/entries/abduction/) *The Stanford Encyclopedia of Philosophy*, 2021.
3. Harman, Gilbert H. ["The Inference to the Best Explanation."](https://doi.org/10.2307/2183532) *The Philosophical Review*, 74(1), 1965, pp. 88-95.
4. Hobbs, Jerry R. ["ACL Lifetime Achievement Award: Influences and Inferences."](https://aclanthology.org/J13-4001/) *Computational Linguistics*, 39(4), 2013, pp. 781-798.
5. Zhou, Zhi-Hua. ["Abductive Learning: Towards Bridging Machine Learning and Logical Reasoning."](https://doi.org/10.1007/s11432-018-9801-4) *Science China Information Sciences*, 62, 2019.
6. Einstein, Albert. Brief an die Familie von Michele Besso, 21. März 1955. Siehe das Archiv [Digital Einstein Papers](https://einsteinpapers.press.princeton.edu/).
7. Hinton, Geoffrey. ["Boltzmann Machines."](https://www.nobelprize.org/prizes/physics/2024/hinton/lecture/) Nobelpreisvorlesung, 8. Dezember 2024.
