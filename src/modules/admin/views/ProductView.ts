import { defineComponent, watchEffect } from "vue";
import { useRouter } from "vue-router";

import { useQuery } from "@tanstack/vue-query";
import { useForm } from 'vee-validate';
import * as yup from 'yup';

import { getProductById } from "@/modules/products/actions";

import CustomInput from "@/modules/common/components/CustomInput.vue";
import CustomTextarea from "@/modules/common/components/CustomTextarea.vue";

const validationSchema = yup.object({
  title: yup.string().required('El título es obligatorio').min(3, 'El título debe tener al menos 3 caracteres'),
  slug: yup.string().required('El slug es obligatorio'),
  description: yup.string().required('La descripción es obligatoria'),
  price: yup.number().typeError('El precio debe ser un número').required('El precio es obligatorio').min(0, 'El precio no puede ser negativo').max(5000, 'El precio es demasiado alto'),
  stock: yup.number().typeError('El stock debe ser un número').required('El stock es obligatorio').min(0, 'El stock no puede ser negativo').integer('El stock debe ser un número entero'),
  gender: yup.string().required('El género es obligatorio').oneOf(['men', 'women', 'kid']),
});

export default defineComponent({
  components: {
    CustomInput,
    CustomTextarea
  },
  props: {
    productId: {
      type: String,
      required: true,
    },
  },
  setup(props) {
    const router = useRouter();

    const { data: product, isError, isLoading } = useQuery({
      queryKey: ['product', props.productId],
      queryFn: () => getProductById(props.productId),
      retry: false,
    });

    const { values, defineField, errors, handleSubmit } = useForm({
      validationSchema
    });
    const [title, titleAttrs] = defineField('title');
    const [slug, slugAttrs] = defineField('slug');
    const [description, descriptionAttrs] = defineField('description');
    const [price, priceAttrs] = defineField('price');
    const [stock, stockAttrs] = defineField('stock');
    const [gender, genderAttrs] = defineField('gender');

    const onSubmit = handleSubmit((values) => {
      console.log(values);
    });

    watchEffect(() => {
      if (isError.value && !isLoading.value) {
        router.replace('/admin/products');
      }
    });

    return {
      // Property
      values,
      errors,

      title,
      titleAttrs,
      slug,
      slugAttrs,
      description,
      descriptionAttrs,
      price,
      priceAttrs,
      stock,
      stockAttrs,
      gender,
      genderAttrs,

      // Getters
      allSizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],

      // Actions
      onSubmit,
    }
  }
});
