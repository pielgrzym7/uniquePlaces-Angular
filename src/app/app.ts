import { Component, signal } from '@angular/core';
import { Place } from './places/place';
import { DecimalPipe } from '@angular/common'; // чтобы выводилось 5.0
// import { NgOptimizedImage } from '@angular/common';

@Component({
  imports: [DecimalPipe],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  // public places: Place[] = []; // пустой массив
  public places: Place[] = [
    {
      id: 1,
      title: 'Aegean Hideaway',
      image: '/images/place1.png',
      category: 'Отель',
      city: 'Имеровигли',
      country: 'Греция',
      rating: 5.0,
      priceCategory: '€€€',
      tags: ['Скала', 'Панорамный вид', 'Тихое место'],
      hiddenTags: ['Природные бассейны'],
      description:
        'Отель, высеченный прямо в скале над морем, где из каждого номера открывается панорамный вид на бескрайний горизонт. Пространство словно становится частью природного ландшафта, а мягкий свет и натуральные материалы.',
      expanded: false, // начальное состояние
    },
    {
      id: 2,
      title: 'Aqua Vista',
      image: '/images/place2.png',
      category: 'Ресторан',
      city: 'Мале',
      country: 'Мальдивы',
      rating: 4.9,
      priceCategory: '€€',
      tags: ['Под водой', 'Вид на рыб'],
      hiddenTags: ['Природные бассейны', 'Туман'],
      description:
        'Ресторан на глубине 5 метров под водой с панорамным видом на бескрайний океан и его обитателей. Огромные стеклянные стены создают ощущение полного погружения: вокруг проплывают тропические рыбы, а солнечные лучи',
      expanded: false, // начальное состояние
    },
    {
      id: 3,
      title: 'Mist Springs',
      image: '/images/place3.png',
      category: 'СПА и релакс',
      city: 'Хаконе',
      country: 'Япония',
      rating: 4.7,
      priceCategory: '€€',
      tags: ['Лес', 'Горячие источники', 'Туман'],
      hiddenTags: ['Природные бассейны'],
      description:
        'Уединённый термальный комплекс среди горного леса, где природные бассейны растворяются в утреннем тумане. Природные горячие источники каскадом спускаются по склону, окружённому густой зеленью и скалами. Здесь можно провести несколько часов в тёплой воде, наслаждаясь тишиной, прохладным горным воздухом и шумом небольших водопадов. Пространство дополнено уютными зонами отдыха, органично вписанными в окружающий пейзаж.',
      expanded: false, // начальное состояние
    },
    {
      id: 4,
      title: 'Skyline Cinema',
      image: '/images/place4.png',
      category: 'Развлечения',
      city: 'Дубай',
      country: 'ОАЭ',
      rating: 4.4,
      priceCategory: '€',
      tags: ['На крыше', 'Вид на город'],
      hiddenTags: ['Туман', 'Природные бассейны'],
      description:
        'Кинотеатр на крыше небоскрёба, где фильмы смотрят под открытым небом на фоне сияющей панорамы ночного города.',
      expanded: false, // начальное состояние
    },
    {
      id: 5,
      title: 'Echoes of Stone',
      image: '/images/place5.png',
      category: 'Культура',
      city: 'Матера',
      country: 'Италия',
      rating: 4.9,
      priceCategory: '€',
      tags: ['Пещеры', 'Иммерсивное искусство'],
      hiddenTags: ['Природные бассейны', 'Туман'],
      description:
        'Галерея внутри древних пещер, где произведения искусства оживают с помощью света, звука и проекций прямо на каменных стенах.',
      expanded: false, // начальное состояние
    },
    {
      id: 6,
      title: 'Aurora Glass Lodge',
      image: '/images/place6.png',
      category: 'Отель',
      city: 'Рованиеми',
      country: 'Финляндия',
      rating: 4.8,
      priceCategory: '€€',
      tags: ['Стеклянная крыша', 'Северное сияние'],
      hiddenTags: ['Природные бассейны', 'Туман'],
      description:
        'Стеклянные домики посреди заснеженного леса, где северное сияние можно наблюдать прямо из кровати. Панорамные стены и прозрачная крыша открывают вид на звёздное небо и бескрайние снежные пейзажи, сохраняя внутри тепло и уют. ',
      expanded: false, // начальное состояние
    },
  ];

  // // id раскрытых карточек — Set даёт независимое раскрытие
  // protected expandedIds = signal<Set<number>>(new Set());
  //
  // protected toggleExpanded(id: number): void {
  //   this.expandedIds.update((ids) => {
  //     const next = new Set(ids);
  //     if (next.has(id)) {
  //       next.delete(id);
  //     } else {
  //       next.add(id);
  //     }
  //     return next;
  //   });
  // }

  toggleExpanded(place: Place): void {
    place.expanded = !place.expanded;
  }
}
