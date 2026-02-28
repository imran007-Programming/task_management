import avatar1 from '../assets/avatar/images.jpg';
import avatar2 from '../assets/avatar/images (1).jpg';
import avatar3 from '../assets/avatar/images (2).jpg';
import avatar4 from '../assets/avatar/images (3).jpg';

const avatars = [avatar1, avatar2, avatar3, avatar4];

export const getAvatar = (id: number | string): string => {
  const index = typeof id === 'number' ? id : parseInt(id.toString());
  return avatars[index % avatars.length];
};
