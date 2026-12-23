// Temporary landscape photos from https://picsum.photos/id/{id}/640/800. Replace each src with a personal photo.
// Each pose specifies center x, center y and width as percentages of the stage.
export type Pose = [number, number, number];
export type Photo = {
  src: string;
  angle: number;
  start: Pose;
  end: Pose;
  mobile: Pose;
  mobileEnd: Pose;
  order: number;
};
export const photos: Photo[] = [
  {
    src: "/examples/10.jpg",
    order: 4,
    angle: 11,
    start: [26, 45, 8.6],
    end: [12, 38, 14.5],
    mobile: [20, 33, 23],
    mobileEnd: [8, 25, 39],
  },
  {
    src: "/examples/15.jpg",
    order: 7,
    angle: -7,
    start: [39, 29, 6.8],
    end: [38, 18, 9.5],
    mobile: [40, 20, 19],
    mobileEnd: [37, 9, 28],
  },
  {
    src: "/examples/29.jpg",
    order: 2,
    angle: 7,
    start: [50, 23, 10.5],
    end: [52, -28, 21],
    mobile: [62, 26, 28],
    mobileEnd: [65, -19, 40],
  },
  {
    src: "/examples/49.jpg",
    order: 8,
    angle: 8,
    start: [67, 48, 6],
    end: [75, 51, 9],
    mobile: [71, 50, 17],
    mobileEnd: [77, 58, 27],
  },
  {
    src: "/examples/57.jpg",
    order: 5,
    angle: -3,
    start: [68, 35, 8],
    end: [83, 23, 13],
    mobile: [82, 33, 19],
    mobileEnd: [84, 24, 34],
  },
  {
    src: "/examples/1015.jpg",
    order: 0,
    angle: 3,
    start: [75, 48, 13.6],
    end: [112, 42, 25],
    mobile: [79, 48, 30],
    mobileEnd: [125, 40, 52],
  },
  {
    src: "/examples/1018.jpg",
    order: 1,
    angle: -5,
    start: [25, 72, 12],
    end: [-15, 110, 23],
    mobile: [23, 55, 32],
    mobileEnd: [-20, 87, 50],
  },
  {
    src: "/examples/1036.jpg",
    order: 6,
    angle: 5,
    start: [44, 64, 7.3],
    end: [44, 67, 11],
    mobile: [40, 69, 23],
    mobileEnd: [35, 64, 36],
  },
  {
    src: "/examples/1043.jpg",
    order: 3,
    angle: -9,
    start: [59, 71, 9.6],
    end: [71, 88, 18],
    mobile: [64, 76, 26],
    mobileEnd: [75, 93, 45],
  },
];
