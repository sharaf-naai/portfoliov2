import { getImageProps } from "next/image";
import { motion } from "./motion";

export default function MobileSource({ src, sizes }: { src: string; sizes: string }) {
  const { props } = getImageProps({ src, alt: "", fill: true, sizes });
  return <source media={motion.compact} srcSet={props.srcSet} sizes={sizes} />;
}
