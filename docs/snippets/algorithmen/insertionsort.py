def insertionsort(liste):
    for i in range(1, len(liste)):
        aktuell = liste[i]
        j = i - 1
        while j >= 0 and liste[j] > aktuell:
            liste[j + 1] = liste[j]     # größeres Element nach rechts schieben
            j -= 1
        liste[j + 1] = aktuell          # in die Lücke einfügen
    return liste

print(insertionsort([5, 2, 9, 1, 7, 3]))
