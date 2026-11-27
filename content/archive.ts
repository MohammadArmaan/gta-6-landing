/**
 * Every still in the library. Like assets.ts, this is data a backend could
 * serve instead. Spoiler albums stay hidden until the visitor opts in.
 */
export interface Album {
  id: string;
  name: string;
  kind: "people" | "places" | "art";
  spoiler?: boolean;
}

export interface ArchiveItem {
  id: string;
  album: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  filename: string;
}

export const albums: readonly Album[] = [
  {
    "id": "jason-and-lucia",
    "name": "Jason and Lucia",
    "kind": "people"
  },
  {
    "id": "jason-duval",
    "name": "Jason Duval",
    "kind": "people"
  },
  {
    "id": "lucia-caminos",
    "name": "Lucia Caminos",
    "kind": "people"
  },
  {
    "id": "cal-hampton",
    "name": "Cal Hampton",
    "kind": "people"
  },
  {
    "id": "boobie-ike",
    "name": "Boobie Ike",
    "kind": "people"
  },
  {
    "id": "drequan-priest",
    "name": "Dre'Quan Priest",
    "kind": "people"
  },
  {
    "id": "real-dimez",
    "name": "Real Dimez",
    "kind": "people"
  },
  {
    "id": "raul-bautista",
    "name": "Raul Bautista",
    "kind": "people"
  },
  {
    "id": "brian-heder",
    "name": "Brian Heder",
    "kind": "people"
  },
  {
    "id": "niko-bellic",
    "name": "Niko Bellic",
    "kind": "people",
    "spoiler": true
  },
  {
    "id": "tomas-caminos",
    "name": "Tomás Caminos",
    "kind": "people",
    "spoiler": true
  },
  {
    "id": "vice-city",
    "name": "Vice City",
    "kind": "places"
  },
  {
    "id": "leonida-keys",
    "name": "Leonida Keys",
    "kind": "places"
  },
  {
    "id": "grassrivers",
    "name": "Grassrivers",
    "kind": "places"
  },
  {
    "id": "port-gellhorn",
    "name": "Port Gellhorn",
    "kind": "places"
  },
  {
    "id": "ambrosia",
    "name": "Ambrosia",
    "kind": "places"
  },
  {
    "id": "mount-kalaga-national-park",
    "name": "Mount Kalaga National Park",
    "kind": "places"
  },
  {
    "id": "artwork",
    "name": "Posters & map",
    "kind": "art"
  }
];

export const archive: readonly ArchiveItem[] = [
 {
  "id": "jason-and-lucia-01",
  "album": "jason-and-lucia",
  "src": "/images/People/Jason and Lucia/Jason_and_Lucia_01.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason and Lucia, screenshot 1",
  "filename": "jason-and-lucia-01.jpg"
 },
 {
  "id": "jason-and-lucia-02",
  "album": "jason-and-lucia",
  "src": "/images/People/Jason and Lucia/Jason_and_Lucia_02.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason and Lucia, screenshot 2",
  "filename": "jason-and-lucia-02.jpg"
 },
 {
  "id": "jason-and-lucia-03",
  "album": "jason-and-lucia",
  "src": "/images/People/Jason and Lucia/Jason_and_Lucia_03.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason and Lucia, screenshot 3",
  "filename": "jason-and-lucia-03.jpg"
 },
 {
  "id": "jason-and-lucia-04",
  "album": "jason-and-lucia",
  "src": "/images/People/Jason and Lucia/Jason_and_Lucia_04.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason and Lucia, screenshot 4",
  "filename": "jason-and-lucia-04.jpg"
 },
 {
  "id": "jason-and-lucia-05",
  "album": "jason-and-lucia",
  "src": "/images/People/Jason and Lucia/Jason_and_Lucia_05.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason and Lucia, screenshot 5",
  "filename": "jason-and-lucia-05.jpg"
 },
 {
  "id": "jason-and-lucia-06",
  "album": "jason-and-lucia",
  "src": "/images/People/Jason and Lucia/Jason_and_Lucia_06.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason and Lucia, screenshot 6",
  "filename": "jason-and-lucia-06.jpg"
 },
 {
  "id": "jason-and-lucia-07",
  "album": "jason-and-lucia",
  "src": "/images/People/Jason and Lucia/Jason_and_Lucia_07.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason and Lucia, screenshot 7",
  "filename": "jason-and-lucia-07.jpg"
 },
 {
  "id": "jason-and-lucia-08",
  "album": "jason-and-lucia",
  "src": "/images/People/Jason and Lucia/Jason_and_Lucia_08.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason and Lucia, screenshot 8",
  "filename": "jason-and-lucia-08.jpg"
 },
 {
  "id": "jason-and-lucia-09",
  "album": "jason-and-lucia",
  "src": "/images/People/Jason and Lucia/Jason_and_Lucia_09.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason and Lucia, screenshot 9",
  "filename": "jason-and-lucia-09.jpg"
 },
 {
  "id": "jason-and-lucia-10",
  "album": "jason-and-lucia",
  "src": "/images/People/Jason and Lucia/Jason_and_Lucia_10.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason and Lucia, screenshot 10",
  "filename": "jason-and-lucia-10.jpg"
 },
 {
  "id": "jason-and-lucia-11",
  "album": "jason-and-lucia",
  "src": "/images/People/Jason and Lucia/Jason_and_Lucia_11.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason and Lucia, screenshot 11",
  "filename": "jason-and-lucia-11.jpg"
 },
 {
  "id": "jason-and-lucia-12",
  "album": "jason-and-lucia",
  "src": "/images/People/Jason and Lucia/Jason_and_Lucia_12.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason and Lucia, screenshot 12",
  "filename": "jason-and-lucia-12.jpg"
 },
 {
  "id": "jason-and-lucia-13",
  "album": "jason-and-lucia",
  "src": "/images/People/Jason and Lucia/Jason_and_Lucia_13.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason and Lucia, screenshot 13",
  "filename": "jason-and-lucia-13.jpg"
 },
 {
  "id": "jason-and-lucia-14",
  "album": "jason-and-lucia",
  "src": "/images/People/Jason and Lucia/Jason_and_Lucia_14.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason and Lucia, screenshot 14",
  "filename": "jason-and-lucia-14.jpg"
 },
 {
  "id": "jason-and-lucia-15",
  "album": "jason-and-lucia",
  "src": "/images/People/Jason and Lucia/Jason_and_Lucia_15.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason and Lucia, screenshot 15",
  "filename": "jason-and-lucia-15.jpg"
 },
 {
  "id": "jason-and-lucia-16",
  "album": "jason-and-lucia",
  "src": "/images/People/Jason and Lucia/Jason_and_Lucia_16.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason and Lucia, screenshot 16",
  "filename": "jason-and-lucia-16.jpg"
 },
 {
  "id": "jason-and-lucia-17",
  "album": "jason-and-lucia",
  "src": "/images/People/Jason and Lucia/Jason_and_Lucia_17.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason and Lucia, screenshot 17",
  "filename": "jason-and-lucia-17.jpg"
 },
 {
  "id": "jason-and-lucia-18",
  "album": "jason-and-lucia",
  "src": "/images/People/Jason and Lucia/Jason_and_Lucia_18.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason and Lucia, screenshot 18",
  "filename": "jason-and-lucia-18.jpg"
 },
 {
  "id": "jason-and-lucia-19",
  "album": "jason-and-lucia",
  "src": "/images/People/Jason and Lucia/Jason_and_Lucia_19.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason and Lucia, screenshot 19",
  "filename": "jason-and-lucia-19.jpg"
 },
 {
  "id": "jason-and-lucia-20",
  "album": "jason-and-lucia",
  "src": "/images/People/Jason and Lucia/Jason_and_Lucia_20.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason and Lucia, screenshot 20",
  "filename": "jason-and-lucia-20.jpg"
 },
 {
  "id": "jason-duval-01",
  "album": "jason-duval",
  "src": "/images/People/Jason Duval/Jason_Duval_01.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason Duval, screenshot 1",
  "filename": "jason-duval-01.jpg"
 },
 {
  "id": "jason-duval-02",
  "album": "jason-duval",
  "src": "/images/People/Jason Duval/Jason_Duval_02.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason Duval, screenshot 2",
  "filename": "jason-duval-02.jpg"
 },
 {
  "id": "jason-duval-03",
  "album": "jason-duval",
  "src": "/images/People/Jason Duval/Jason_Duval_03.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason Duval, screenshot 3",
  "filename": "jason-duval-03.jpg"
 },
 {
  "id": "jason-duval-04",
  "album": "jason-duval",
  "src": "/images/People/Jason Duval/Jason_Duval_04.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason Duval, screenshot 4",
  "filename": "jason-duval-04.jpg"
 },
 {
  "id": "jason-duval-05",
  "album": "jason-duval",
  "src": "/images/People/Jason Duval/Jason_Duval_05.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason Duval, screenshot 5",
  "filename": "jason-duval-05.jpg"
 },
 {
  "id": "jason-duval-06",
  "album": "jason-duval",
  "src": "/images/People/Jason Duval/Jason_Duval_06.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason Duval, screenshot 6",
  "filename": "jason-duval-06.jpg"
 },
 {
  "id": "jason-duval-07",
  "album": "jason-duval",
  "src": "/images/People/Jason Duval/Jason_Duval_07.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason Duval, screenshot 7",
  "filename": "jason-duval-07.jpg"
 },
 {
  "id": "jason-duval-08",
  "album": "jason-duval",
  "src": "/images/People/Jason Duval/Jason_Duval_08.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason Duval, screenshot 8",
  "filename": "jason-duval-08.jpg"
 },
 {
  "id": "jason-duval-09",
  "album": "jason-duval",
  "src": "/images/People/Jason Duval/Jason_Duval_09.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason Duval, screenshot 9",
  "filename": "jason-duval-09.jpg"
 },
 {
  "id": "jason-duval-10",
  "album": "jason-duval",
  "src": "/images/People/Jason Duval/Jason_Duval_10.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason Duval, screenshot 10",
  "filename": "jason-duval-10.jpg"
 },
 {
  "id": "jason-duval-11",
  "album": "jason-duval",
  "src": "/images/People/Jason Duval/Jason_Duval_11.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason Duval, screenshot 11",
  "filename": "jason-duval-11.jpg"
 },
 {
  "id": "jason-duval-12",
  "album": "jason-duval",
  "src": "/images/People/Jason Duval/Jason_Duval_12.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason Duval, screenshot 12",
  "filename": "jason-duval-12.jpg"
 },
 {
  "id": "jason-duval-13",
  "album": "jason-duval",
  "src": "/images/People/Jason Duval/Jason_Duval_13.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason Duval, screenshot 13",
  "filename": "jason-duval-13.jpg"
 },
 {
  "id": "jason-duval-14",
  "album": "jason-duval",
  "src": "/images/People/Jason Duval/Jason_Duval_14.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason Duval, screenshot 14",
  "filename": "jason-duval-14.jpg"
 },
 {
  "id": "jason-duval-15",
  "album": "jason-duval",
  "src": "/images/People/Jason Duval/Jason_Duval_15.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason Duval, screenshot 15",
  "filename": "jason-duval-15.jpg"
 },
 {
  "id": "jason-duval-16",
  "album": "jason-duval",
  "src": "/images/People/Jason Duval/Jason_Duval_16.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason Duval, screenshot 16",
  "filename": "jason-duval-16.jpg"
 },
 {
  "id": "jason-duval-17",
  "album": "jason-duval",
  "src": "/images/People/Jason Duval/Jason_Duval_17.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason Duval, screenshot 17",
  "filename": "jason-duval-17.jpg"
 },
 {
  "id": "jason-duval-18",
  "album": "jason-duval",
  "src": "/images/People/Jason Duval/Jason_Duval_18.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason Duval, screenshot 18",
  "filename": "jason-duval-18.jpg"
 },
 {
  "id": "jason-duval-19",
  "album": "jason-duval",
  "src": "/images/People/Jason Duval/Jason_Duval_19.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason Duval, screenshot 19",
  "filename": "jason-duval-19.jpg"
 },
 {
  "id": "jason-duval-20",
  "album": "jason-duval",
  "src": "/images/People/Jason Duval/1a2097aff4467-screenshotUrl.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason Duval, screenshot 20",
  "filename": "jason-duval-20.jpg"
 },
 {
  "id": "jason-duval-21",
  "album": "jason-duval",
  "src": "/images/People/Jason Duval/1a2097b2cf864-screenshotUrl.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason Duval, screenshot 21",
  "filename": "jason-duval-21.jpg"
 },
 {
  "id": "jason-duval-22",
  "album": "jason-duval",
  "src": "/images/People/Jason Duval/1a2097b3eea88-screenshotUrl.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason Duval, screenshot 22",
  "filename": "jason-duval-22.jpg"
 },
 {
  "id": "jason-duval-23",
  "album": "jason-duval",
  "src": "/images/People/Jason Duval/1a2097b525483-screenshotUrl.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Jason Duval, screenshot 23",
  "filename": "jason-duval-23.jpg"
 },
 {
  "id": "lucia-caminos-01",
  "album": "lucia-caminos",
  "src": "/images/People/Lucia Caminos/Lucia_Caminos_01.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Lucia Caminos, screenshot 1",
  "filename": "lucia-caminos-01.jpg"
 },
 {
  "id": "lucia-caminos-02",
  "album": "lucia-caminos",
  "src": "/images/People/Lucia Caminos/Lucia_Caminos_02.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Lucia Caminos, screenshot 2",
  "filename": "lucia-caminos-02.jpg"
 },
 {
  "id": "lucia-caminos-03",
  "album": "lucia-caminos",
  "src": "/images/People/Lucia Caminos/Lucia_Caminos_03.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Lucia Caminos, screenshot 3",
  "filename": "lucia-caminos-03.jpg"
 },
 {
  "id": "lucia-caminos-04",
  "album": "lucia-caminos",
  "src": "/images/People/Lucia Caminos/Lucia_Caminos_04.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Lucia Caminos, screenshot 4",
  "filename": "lucia-caminos-04.jpg"
 },
 {
  "id": "lucia-caminos-05",
  "album": "lucia-caminos",
  "src": "/images/People/Lucia Caminos/Lucia_Caminos_05.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Lucia Caminos, screenshot 5",
  "filename": "lucia-caminos-05.jpg"
 },
 {
  "id": "lucia-caminos-06",
  "album": "lucia-caminos",
  "src": "/images/People/Lucia Caminos/Lucia_Caminos_06.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Lucia Caminos, screenshot 6",
  "filename": "lucia-caminos-06.jpg"
 },
 {
  "id": "lucia-caminos-07",
  "album": "lucia-caminos",
  "src": "/images/People/Lucia Caminos/Lucia_Caminos_07.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Lucia Caminos, screenshot 7",
  "filename": "lucia-caminos-07.jpg"
 },
 {
  "id": "lucia-caminos-08",
  "album": "lucia-caminos",
  "src": "/images/People/Lucia Caminos/Lucia_Caminos_08.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Lucia Caminos, screenshot 8",
  "filename": "lucia-caminos-08.jpg"
 },
 {
  "id": "lucia-caminos-09",
  "album": "lucia-caminos",
  "src": "/images/People/Lucia Caminos/Lucia_Caminos_09.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Lucia Caminos, screenshot 9",
  "filename": "lucia-caminos-09.jpg"
 },
 {
  "id": "lucia-caminos-10",
  "album": "lucia-caminos",
  "src": "/images/People/Lucia Caminos/Lucia_Caminos_10.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Lucia Caminos, screenshot 10",
  "filename": "lucia-caminos-10.jpg"
 },
 {
  "id": "lucia-caminos-11",
  "album": "lucia-caminos",
  "src": "/images/People/Lucia Caminos/Lucia_Caminos_11.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Lucia Caminos, screenshot 11",
  "filename": "lucia-caminos-11.jpg"
 },
 {
  "id": "lucia-caminos-12",
  "album": "lucia-caminos",
  "src": "/images/People/Lucia Caminos/Lucia_Caminos_12.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Lucia Caminos, screenshot 12",
  "filename": "lucia-caminos-12.jpg"
 },
 {
  "id": "lucia-caminos-13",
  "album": "lucia-caminos",
  "src": "/images/People/Lucia Caminos/Lucia_Caminos_13.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Lucia Caminos, screenshot 13",
  "filename": "lucia-caminos-13.jpg"
 },
 {
  "id": "lucia-caminos-14",
  "album": "lucia-caminos",
  "src": "/images/People/Lucia Caminos/Lucia_Caminos_14.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Lucia Caminos, screenshot 14",
  "filename": "lucia-caminos-14.jpg"
 },
 {
  "id": "cal-hampton-01",
  "album": "cal-hampton",
  "src": "/images/People/Cal Hampton/Cal_Hampton_01.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Cal Hampton, screenshot 1",
  "filename": "cal-hampton-01.jpg"
 },
 {
  "id": "cal-hampton-02",
  "album": "cal-hampton",
  "src": "/images/People/Cal Hampton/Cal_Hampton_02.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Cal Hampton, screenshot 2",
  "filename": "cal-hampton-02.jpg"
 },
 {
  "id": "cal-hampton-03",
  "album": "cal-hampton",
  "src": "/images/People/Cal Hampton/Cal_Hampton_03.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Cal Hampton, screenshot 3",
  "filename": "cal-hampton-03.jpg"
 },
 {
  "id": "cal-hampton-04",
  "album": "cal-hampton",
  "src": "/images/People/Cal Hampton/Cal_Hampton_04.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Cal Hampton, screenshot 4",
  "filename": "cal-hampton-04.jpg"
 },
 {
  "id": "boobie-ike-01",
  "album": "boobie-ike",
  "src": "/images/People/Boobie Ike/Boobie_Ike_01.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Boobie Ike, screenshot 1",
  "filename": "boobie-ike-01.jpg"
 },
 {
  "id": "boobie-ike-02",
  "album": "boobie-ike",
  "src": "/images/People/Boobie Ike/Boobie_Ike_02.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Boobie Ike, screenshot 2",
  "filename": "boobie-ike-02.jpg"
 },
 {
  "id": "boobie-ike-03",
  "album": "boobie-ike",
  "src": "/images/People/Boobie Ike/Boobie_Ike_03.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Boobie Ike, screenshot 3",
  "filename": "boobie-ike-03.jpg"
 },
 {
  "id": "boobie-ike-04",
  "album": "boobie-ike",
  "src": "/images/People/Boobie Ike/Boobie_Ike_04.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Boobie Ike, screenshot 4",
  "filename": "boobie-ike-04.jpg"
 },
 {
  "id": "drequan-priest-01",
  "album": "drequan-priest",
  "src": "/images/People/DreQuan Priest/DreQuan_Priest_01.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Dre'Quan Priest, screenshot 1",
  "filename": "drequan-priest-01.jpg"
 },
 {
  "id": "drequan-priest-02",
  "album": "drequan-priest",
  "src": "/images/People/DreQuan Priest/DreQuan_Priest_02.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Dre'Quan Priest, screenshot 2",
  "filename": "drequan-priest-02.jpg"
 },
 {
  "id": "drequan-priest-03",
  "album": "drequan-priest",
  "src": "/images/People/DreQuan Priest/DreQuan_Priest_03.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Dre'Quan Priest, screenshot 3",
  "filename": "drequan-priest-03.jpg"
 },
 {
  "id": "drequan-priest-04",
  "album": "drequan-priest",
  "src": "/images/People/DreQuan Priest/DreQuan_Priest_04.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Dre'Quan Priest, screenshot 4",
  "filename": "drequan-priest-04.jpg"
 },
 {
  "id": "real-dimez-01",
  "album": "real-dimez",
  "src": "/images/People/Real Dimez/Real_Dimez_01.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Real Dimez, screenshot 1",
  "filename": "real-dimez-01.jpg"
 },
 {
  "id": "real-dimez-02",
  "album": "real-dimez",
  "src": "/images/People/Real Dimez/Real_Dimez_02.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Real Dimez, screenshot 2",
  "filename": "real-dimez-02.jpg"
 },
 {
  "id": "real-dimez-03",
  "album": "real-dimez",
  "src": "/images/People/Real Dimez/Real_Dimez_03.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Real Dimez, screenshot 3",
  "filename": "real-dimez-03.jpg"
 },
 {
  "id": "real-dimez-04",
  "album": "real-dimez",
  "src": "/images/People/Real Dimez/Real_Dimez_04.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Real Dimez, screenshot 4",
  "filename": "real-dimez-04.jpg"
 },
 {
  "id": "raul-bautista-01",
  "album": "raul-bautista",
  "src": "/images/People/Raul Bautista/Raul_Bautista_01.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Raul Bautista, screenshot 1",
  "filename": "raul-bautista-01.jpg"
 },
 {
  "id": "raul-bautista-02",
  "album": "raul-bautista",
  "src": "/images/People/Raul Bautista/Raul_Bautista_02.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Raul Bautista, screenshot 2",
  "filename": "raul-bautista-02.jpg"
 },
 {
  "id": "raul-bautista-03",
  "album": "raul-bautista",
  "src": "/images/People/Raul Bautista/Raul_Bautista_03.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Raul Bautista, screenshot 3",
  "filename": "raul-bautista-03.jpg"
 },
 {
  "id": "raul-bautista-04",
  "album": "raul-bautista",
  "src": "/images/People/Raul Bautista/Raul_Bautista_04.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Raul Bautista, screenshot 4",
  "filename": "raul-bautista-04.jpg"
 },
 {
  "id": "brian-heder-01",
  "album": "brian-heder",
  "src": "/images/People/Brian Heder/Brian_Heder_01.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Brian Heder, screenshot 1",
  "filename": "brian-heder-01.jpg"
 },
 {
  "id": "brian-heder-02",
  "album": "brian-heder",
  "src": "/images/People/Brian Heder/Brian_Heder_02.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Brian Heder, screenshot 2",
  "filename": "brian-heder-02.jpg"
 },
 {
  "id": "brian-heder-03",
  "album": "brian-heder",
  "src": "/images/People/Brian Heder/Brian_Heder_03.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Brian Heder, screenshot 3",
  "filename": "brian-heder-03.jpg"
 },
 {
  "id": "brian-heder-04",
  "album": "brian-heder",
  "src": "/images/People/Brian Heder/Brian_Heder_04.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Brian Heder, screenshot 4",
  "filename": "brian-heder-04.jpg"
 },
 {
  "id": "niko-bellic-01",
  "album": "niko-bellic",
  "src": "/images/People/Niko Bellic/Niko_Bellic_01.jpg",
  "width": 1544,
  "height": 1100,
  "alt": "Niko Bellic, screenshot 1",
  "filename": "niko-bellic-01.jpg"
 },
 {
  "id": "niko-bellic-02",
  "album": "niko-bellic",
  "src": "/images/People/Niko Bellic/Niko_Bellic_02.jpg",
  "width": 986,
  "height": 1138,
  "alt": "Niko Bellic, screenshot 2",
  "filename": "niko-bellic-02.jpg"
 },
 {
  "id": "niko-bellic-03",
  "album": "niko-bellic",
  "src": "/images/People/Niko Bellic/Niko_Bellic_03.jpg",
  "width": 807,
  "height": 822,
  "alt": "Niko Bellic, screenshot 3",
  "filename": "niko-bellic-03.jpg"
 },
 {
  "id": "tomas-caminos-01",
  "album": "tomas-caminos",
  "src": "/images/People/Tomas Caminos/Tomas_Caminos_01.jpg",
  "width": 529,
  "height": 773,
  "alt": "Tomás Caminos, screenshot 1",
  "filename": "tomas-caminos-01.jpg"
 },
 {
  "id": "tomas-caminos-02",
  "album": "tomas-caminos",
  "src": "/images/People/Tomas Caminos/Tomas_Caminos_02.jpg",
  "width": 1703,
  "height": 902,
  "alt": "Tomás Caminos, screenshot 2",
  "filename": "tomas-caminos-02.jpg"
 },
 {
  "id": "vice-city-01",
  "album": "vice-city",
  "src": "/images/Places/Vice City/Vice_City_01.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 1",
  "filename": "vice-city-01.jpg"
 },
 {
  "id": "vice-city-02",
  "album": "vice-city",
  "src": "/images/Places/Vice City/Vice_City_02.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 2",
  "filename": "vice-city-02.jpg"
 },
 {
  "id": "vice-city-03",
  "album": "vice-city",
  "src": "/images/Places/Vice City/Vice_City_03.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 3",
  "filename": "vice-city-03.jpg"
 },
 {
  "id": "vice-city-04",
  "album": "vice-city",
  "src": "/images/Places/Vice City/Vice_City_04.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 4",
  "filename": "vice-city-04.jpg"
 },
 {
  "id": "vice-city-05",
  "album": "vice-city",
  "src": "/images/Places/Vice City/Vice_City_05.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 5",
  "filename": "vice-city-05.jpg"
 },
 {
  "id": "vice-city-06",
  "album": "vice-city",
  "src": "/images/Places/Vice City/Vice_City_06.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 6",
  "filename": "vice-city-06.jpg"
 },
 {
  "id": "vice-city-07",
  "album": "vice-city",
  "src": "/images/Places/Vice City/Vice_City_07.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 7",
  "filename": "vice-city-07.jpg"
 },
 {
  "id": "vice-city-08",
  "album": "vice-city",
  "src": "/images/Places/Vice City/Vice_City_08.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 8",
  "filename": "vice-city-08.jpg"
 },
 {
  "id": "vice-city-09",
  "album": "vice-city",
  "src": "/images/Places/Vice City/Vice_City_09.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 9",
  "filename": "vice-city-09.jpg"
 },
 {
  "id": "vice-city-10",
  "album": "vice-city",
  "src": "/images/Places/Vice City/Vice_City_10.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 10",
  "filename": "vice-city-10.jpg"
 },
 {
  "id": "vice-city-11",
  "album": "vice-city",
  "src": "/images/Places/Vice City/Vice_City_11.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 11",
  "filename": "vice-city-11.jpg"
 },
 {
  "id": "vice-city-12",
  "album": "vice-city",
  "src": "/images/Places/Vice City/Vice_City_12.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 12",
  "filename": "vice-city-12.jpg"
 },
 {
  "id": "vice-city-13",
  "album": "vice-city",
  "src": "/images/Places/Vice City/Vice_City_13.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 13",
  "filename": "vice-city-13.jpg"
 },
 {
  "id": "vice-city-14",
  "album": "vice-city",
  "src": "/images/Places/Vice City/Vice_City_14.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 14",
  "filename": "vice-city-14.jpg"
 },
 {
  "id": "vice-city-15",
  "album": "vice-city",
  "src": "/images/Places/Vice City/Vice_City_15.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 15",
  "filename": "vice-city-15.jpg"
 },
 {
  "id": "vice-city-16",
  "album": "vice-city",
  "src": "/images/Places/Vice City/Vice_City_16.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 16",
  "filename": "vice-city-16.jpg"
 },
 {
  "id": "vice-city-17",
  "album": "vice-city",
  "src": "/images/Places/Vice City/Vice_City_17.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 17",
  "filename": "vice-city-17.jpg"
 },
 {
  "id": "vice-city-18",
  "album": "vice-city",
  "src": "/images/Places/Vice City/Vice_City_18.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 18",
  "filename": "vice-city-18.jpg"
 },
 {
  "id": "vice-city-19",
  "album": "vice-city",
  "src": "/images/Places/Vice City/Vice_City_19.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 19",
  "filename": "vice-city-19.jpg"
 },
 {
  "id": "vice-city-20",
  "album": "vice-city",
  "src": "/images/Places/Vice City/Vice_City_20.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 20",
  "filename": "vice-city-20.jpg"
 },
 {
  "id": "vice-city-21",
  "album": "vice-city",
  "src": "/images/Places/Vice City/Vice_City_21.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 21",
  "filename": "vice-city-21.jpg"
 },
 {
  "id": "vice-city-22",
  "album": "vice-city",
  "src": "/images/Places/Vice City/Vice_City_22.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 22",
  "filename": "vice-city-22.jpg"
 },
 {
  "id": "vice-city-23",
  "album": "vice-city",
  "src": "/images/Places/Vice City/Vice_City_23.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 23",
  "filename": "vice-city-23.jpg"
 },
 {
  "id": "vice-city-24",
  "album": "vice-city",
  "src": "/images/Places/Vice City/Vice_City_24.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 24",
  "filename": "vice-city-24.jpg"
 },
 {
  "id": "vice-city-25",
  "album": "vice-city",
  "src": "/images/Places/Vice City/Vice_City_25.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 25",
  "filename": "vice-city-25.jpg"
 },
 {
  "id": "vice-city-26",
  "album": "vice-city",
  "src": "/images/Places/Vice City/Vice_City_26.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 26",
  "filename": "vice-city-26.jpg"
 },
 {
  "id": "vice-city-27",
  "album": "vice-city",
  "src": "/images/Places/Vice City/Vice_City_27.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 27",
  "filename": "vice-city-27.jpg"
 },
 {
  "id": "vice-city-28",
  "album": "vice-city",
  "src": "/images/Places/Vice City/1a2098778cc90-screenshotUrl.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 28",
  "filename": "vice-city-28.jpg"
 },
 {
  "id": "vice-city-29",
  "album": "vice-city",
  "src": "/images/Places/Vice City/1a20987364367-screenshotUrl.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 29",
  "filename": "vice-city-29.jpg"
 },
 {
  "id": "vice-city-30",
  "album": "vice-city",
  "src": "/images/Places/Vice City/1a20987688113-screenshotUrl.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Vice City, screenshot 30",
  "filename": "vice-city-30.jpg"
 },
 {
  "id": "leonida-keys-01",
  "album": "leonida-keys",
  "src": "/images/Places/Leonida Keys/Leonida_Keys_01.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Leonida Keys, screenshot 1",
  "filename": "leonida-keys-01.jpg"
 },
 {
  "id": "leonida-keys-02",
  "album": "leonida-keys",
  "src": "/images/Places/Leonida Keys/Leonida_Keys_02.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Leonida Keys, screenshot 2",
  "filename": "leonida-keys-02.jpg"
 },
 {
  "id": "leonida-keys-03",
  "album": "leonida-keys",
  "src": "/images/Places/Leonida Keys/Leonida_Keys_03.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Leonida Keys, screenshot 3",
  "filename": "leonida-keys-03.jpg"
 },
 {
  "id": "leonida-keys-04",
  "album": "leonida-keys",
  "src": "/images/Places/Leonida Keys/Leonida_Keys_04.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Leonida Keys, screenshot 4",
  "filename": "leonida-keys-04.jpg"
 },
 {
  "id": "leonida-keys-05",
  "album": "leonida-keys",
  "src": "/images/Places/Leonida Keys/Leonida_Keys_05.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Leonida Keys, screenshot 5",
  "filename": "leonida-keys-05.jpg"
 },
 {
  "id": "leonida-keys-06",
  "album": "leonida-keys",
  "src": "/images/Places/Leonida Keys/Leonida_Keys_06.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Leonida Keys, screenshot 6",
  "filename": "leonida-keys-06.jpg"
 },
 {
  "id": "leonida-keys-07",
  "album": "leonida-keys",
  "src": "/images/Places/Leonida Keys/Leonida_Keys_07.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Leonida Keys, screenshot 7",
  "filename": "leonida-keys-07.jpg"
 },
 {
  "id": "grassrivers-01",
  "album": "grassrivers",
  "src": "/images/Places/Grassrivers/Grassrivers_01.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Grassrivers, screenshot 1",
  "filename": "grassrivers-01.jpg"
 },
 {
  "id": "grassrivers-02",
  "album": "grassrivers",
  "src": "/images/Places/Grassrivers/Grassrivers_02.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Grassrivers, screenshot 2",
  "filename": "grassrivers-02.jpg"
 },
 {
  "id": "grassrivers-03",
  "album": "grassrivers",
  "src": "/images/Places/Grassrivers/Grassrivers_03.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Grassrivers, screenshot 3",
  "filename": "grassrivers-03.jpg"
 },
 {
  "id": "grassrivers-04",
  "album": "grassrivers",
  "src": "/images/Places/Grassrivers/Grassrivers_04.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Grassrivers, screenshot 4",
  "filename": "grassrivers-04.jpg"
 },
 {
  "id": "grassrivers-05",
  "album": "grassrivers",
  "src": "/images/Places/Grassrivers/Grassrivers_05.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Grassrivers, screenshot 5",
  "filename": "grassrivers-05.jpg"
 },
 {
  "id": "grassrivers-06",
  "album": "grassrivers",
  "src": "/images/Places/Grassrivers/Grassrivers_06.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Grassrivers, screenshot 6",
  "filename": "grassrivers-06.jpg"
 },
 {
  "id": "grassrivers-07",
  "album": "grassrivers",
  "src": "/images/Places/Grassrivers/Grassrivers_07.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Grassrivers, screenshot 7",
  "filename": "grassrivers-07.jpg"
 },
 {
  "id": "grassrivers-08",
  "album": "grassrivers",
  "src": "/images/Places/Grassrivers/Grassrivers_08.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Grassrivers, screenshot 8",
  "filename": "grassrivers-08.jpg"
 },
 {
  "id": "port-gellhorn-01",
  "album": "port-gellhorn",
  "src": "/images/Places/Port Gellhorn/Port_Gellhorn_01.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Port Gellhorn, screenshot 1",
  "filename": "port-gellhorn-01.jpg"
 },
 {
  "id": "port-gellhorn-02",
  "album": "port-gellhorn",
  "src": "/images/Places/Port Gellhorn/Port_Gellhorn_02.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Port Gellhorn, screenshot 2",
  "filename": "port-gellhorn-02.jpg"
 },
 {
  "id": "port-gellhorn-03",
  "album": "port-gellhorn",
  "src": "/images/Places/Port Gellhorn/Port_Gellhorn_03.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Port Gellhorn, screenshot 3",
  "filename": "port-gellhorn-03.jpg"
 },
 {
  "id": "port-gellhorn-04",
  "album": "port-gellhorn",
  "src": "/images/Places/Port Gellhorn/Port_Gellhorn_04.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Port Gellhorn, screenshot 4",
  "filename": "port-gellhorn-04.jpg"
 },
 {
  "id": "port-gellhorn-05",
  "album": "port-gellhorn",
  "src": "/images/Places/Port Gellhorn/Port_Gellhorn_05.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Port Gellhorn, screenshot 5",
  "filename": "port-gellhorn-05.jpg"
 },
 {
  "id": "port-gellhorn-06",
  "album": "port-gellhorn",
  "src": "/images/Places/Port Gellhorn/Port_Gellhorn_06.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Port Gellhorn, screenshot 6",
  "filename": "port-gellhorn-06.jpg"
 },
 {
  "id": "port-gellhorn-07",
  "album": "port-gellhorn",
  "src": "/images/Places/Port Gellhorn/Port_Gellhorn_07.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Port Gellhorn, screenshot 7",
  "filename": "port-gellhorn-07.jpg"
 },
 {
  "id": "ambrosia-01",
  "album": "ambrosia",
  "src": "/images/Places/Ambrosia/Ambrosia_01.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Ambrosia, screenshot 1",
  "filename": "ambrosia-01.jpg"
 },
 {
  "id": "ambrosia-02",
  "album": "ambrosia",
  "src": "/images/Places/Ambrosia/Ambrosia_02.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Ambrosia, screenshot 2",
  "filename": "ambrosia-02.jpg"
 },
 {
  "id": "ambrosia-03",
  "album": "ambrosia",
  "src": "/images/Places/Ambrosia/Ambrosia_03.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Ambrosia, screenshot 3",
  "filename": "ambrosia-03.jpg"
 },
 {
  "id": "ambrosia-04",
  "album": "ambrosia",
  "src": "/images/Places/Ambrosia/Ambrosia_04.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Ambrosia, screenshot 4",
  "filename": "ambrosia-04.jpg"
 },
 {
  "id": "ambrosia-05",
  "album": "ambrosia",
  "src": "/images/Places/Ambrosia/Ambrosia_05.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Ambrosia, screenshot 5",
  "filename": "ambrosia-05.jpg"
 },
 {
  "id": "ambrosia-06",
  "album": "ambrosia",
  "src": "/images/Places/Ambrosia/Ambrosia_06.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Ambrosia, screenshot 6",
  "filename": "ambrosia-06.jpg"
 },
 {
  "id": "mount-kalaga-national-park-01",
  "album": "mount-kalaga-national-park",
  "src": "/images/Places/Mount Kalaga National Park/Mount_Kalaga_National_Park_01.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Mount Kalaga National Park, screenshot 1",
  "filename": "mount-kalaga-national-park-01.jpg"
 },
 {
  "id": "mount-kalaga-national-park-02",
  "album": "mount-kalaga-national-park",
  "src": "/images/Places/Mount Kalaga National Park/Mount_Kalaga_National_Park_02.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Mount Kalaga National Park, screenshot 2",
  "filename": "mount-kalaga-national-park-02.jpg"
 },
 {
  "id": "mount-kalaga-national-park-03",
  "album": "mount-kalaga-national-park",
  "src": "/images/Places/Mount Kalaga National Park/Mount_Kalaga_National_Park_03.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Mount Kalaga National Park, screenshot 3",
  "filename": "mount-kalaga-national-park-03.jpg"
 },
 {
  "id": "mount-kalaga-national-park-04",
  "album": "mount-kalaga-national-park",
  "src": "/images/Places/Mount Kalaga National Park/Mount_Kalaga_National_Park_04.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Mount Kalaga National Park, screenshot 4",
  "filename": "mount-kalaga-national-park-04.jpg"
 },
 {
  "id": "mount-kalaga-national-park-05",
  "album": "mount-kalaga-national-park",
  "src": "/images/Places/Mount Kalaga National Park/Mount_Kalaga_National_Park_05.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Mount Kalaga National Park, screenshot 5",
  "filename": "mount-kalaga-national-park-05.jpg"
 },
 {
  "id": "mount-kalaga-national-park-06",
  "album": "mount-kalaga-national-park",
  "src": "/images/Places/Mount Kalaga National Park/Mount_Kalaga_National_Park_06.jpg",
  "width": 3840,
  "height": 2160,
  "alt": "Mount Kalaga National Park, screenshot 6",
  "filename": "mount-kalaga-national-park-06.jpg"
 },
 {
  "id": "artwork-01",
  "album": "artwork",
  "src": "/images/Cover_Art_Poster.jpg",
  "width": 2805,
  "height": 3840,
  "alt": "Official cover art poster",
  "filename": "cover-art-poster.jpg"
 },
 {
  "id": "artwork-02",
  "album": "artwork",
  "src": "/images/Leonida_Map_Poster.jpg",
  "width": 2805,
  "height": 3840,
  "alt": "Map of the state of Leonida",
  "filename": "leonida-map-poster.jpg"
 }
];
